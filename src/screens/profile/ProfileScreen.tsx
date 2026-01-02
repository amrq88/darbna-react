import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchUserStats, fetchUserSettings, updateUserSettings } from '../../store/slices/userSlice';
import { updateProfileAsync } from '../../store/slices/authSlice';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Loading from '../../components/common/Loading';
import { useTranslation } from 'react-i18next';
import { User } from '../../types/auth.types';
import { UserSettings } from '../../types/user.types';
import { setItem } from '../../utils/storage';
import './ProfileScreen.css';

const ProfileScreen: React.FC = () => {
  const { user, logout, isLoading: authLoading } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { stats, isLoading: statsLoading, settings, isLoadingSettings } = useAppSelector((state) => state.user);
  const { error: updateError } = useAppSelector((state) => state.auth);
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<User>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [accessibilitySettings, setAccessibilitySettings] = useState<Partial<UserSettings>>({});
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  useEffect(() => {
    dispatch(fetchUserStats());
    dispatch(fetchUserSettings());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone_number: user.phone_number || '',
        age: user.age || undefined,
        date_of_birth: user.date_of_birth || '',
        gender: user.gender || '',
        nationality: user.nationality || '',
        country: user.country || '',
        city: user.city || '',
        address: user.address || '',
        employment_status: user.employment_status || '',
        education_level: user.education_level || '',
        has_disability: user.has_disability || false,
        disability_type: user.disability_type || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (settings && !isSavingSettings) {
      // Only update from Redux if we're not currently saving (to avoid resetting during save)
      setAccessibilitySettings({
        dark_mode: settings.dark_mode,
        high_contrast: settings.high_contrast,
        font_size: settings.font_size || 'medium',
        screen_reader: settings.screen_reader,
      });
    }
  }, [settings, isSavingSettings]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleLanguageChange = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
    // Update settings if available
    if (settings) {
      dispatch(updateUserSettings({ language: newLang }));
    }
  };

  const handleInputChange = (field: keyof User, value: string | number | boolean | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name || formData.name.trim().length === 0) {
      errors.name = t('profile.errors.nameRequired') || 'Name is required';
    }

    if (formData.age !== undefined && formData.age !== null) {
      if (formData.age < 1 || formData.age > 120) {
        errors.age = t('profile.errors.invalidAge') || 'Age must be between 1 and 120';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    try {
      // Include email in the update request (API requires it, even though it's read-only)
      const dataToUpdate = {
        ...formData,
        email: user?.email, // Include email from current user
      };
      const result = await dispatch(updateProfileAsync(dataToUpdate));
      if (updateProfileAsync.fulfilled.match(result)) {
        setIsEditing(false);
        setFormErrors({});
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    // Reset form data to original user data
    if (user) {
      setFormData({
        name: user.name || '',
        phone_number: user.phone_number || '',
        age: user.age || undefined,
        date_of_birth: user.date_of_birth || '',
        gender: user.gender || '',
        nationality: user.nationality || '',
        country: user.country || '',
        city: user.city || '',
        address: user.address || '',
        employment_status: user.employment_status || '',
        education_level: user.education_level || '',
        has_disability: user.has_disability || false,
        disability_type: user.disability_type || '',
      });
    }
    setIsEditing(false);
    setFormErrors({});
  };

  const handleAccessibilitySettingChange = (key: keyof UserSettings, value: any) => {
    const newSettings = { ...accessibilitySettings, [key]: value };
    setAccessibilitySettings(newSettings);
    // Apply immediately for better UX
    applyAccessibilitySettingsImmediate(newSettings);
    // Save to localStorage immediately
    setItem('accessibility_settings', JSON.stringify(newSettings));
    // Save to API
    handleSaveAccessibilitySettings(newSettings);
  };

  const applyAccessibilitySettingsImmediate = (settingsToApply: Partial<UserSettings>) => {
    const root = document.documentElement;
    const body = document.body;
    
    // Apply font size
    if (settingsToApply.font_size) {
      root.setAttribute('data-font-size', settingsToApply.font_size);
    }
    
    // Apply high contrast
    if (settingsToApply.high_contrast) {
      root.classList.add('high-contrast');
      body.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
      body.classList.remove('high-contrast');
    }
    
    // Apply dark mode
    if (settingsToApply.dark_mode) {
      root.classList.add('dark-mode');
      body.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
      body.classList.remove('dark-mode');
    }
    
    // Apply screen reader optimizations
    if (settingsToApply.screen_reader) {
      root.classList.add('screen-reader-optimized');
      body.classList.add('screen-reader-optimized');
      body.setAttribute('aria-live', 'polite');
    } else {
      root.classList.remove('screen-reader-optimized');
      body.classList.remove('screen-reader-optimized');
      body.removeAttribute('aria-live');
    }
  };

  const handleSaveAccessibilitySettings = async (settingsToSave?: Partial<UserSettings>) => {
    const settingsToUpdate = settingsToSave || accessibilitySettings;
    setIsSavingSettings(true);
    try {
      // Save to API
      await dispatch(updateUserSettings(settingsToUpdate));
      // Settings are already saved to localStorage in handleAccessibilitySettingChange
      // But save again here to ensure consistency
      await setItem('accessibility_settings', JSON.stringify(settingsToUpdate));
    } catch (error) {
      console.error('Failed to update accessibility settings:', error);
      // Even if API fails, ensure localStorage is updated
      await setItem('accessibility_settings', JSON.stringify(settingsToUpdate));
    } finally {
      setIsSavingSettings(false);
    }
  };

  useEffect(() => {
    // Apply settings when they're loaded from Redux
    if (accessibilitySettings && Object.keys(accessibilitySettings).length > 0) {
      applyAccessibilitySettingsImmediate(accessibilitySettings);
    }
  }, [settings]); // Watch settings from Redux, not local state

  if (authLoading || statsLoading) {
    return <Loading fullScreen message={t('common.loading')} />;
  }

  if (!user) {
    return <div className="profile-error">{t('profile.notFound') || 'User not found'}</div>;
  }

  const genderOptions = ['Male', 'Female'];
  const employmentOptions = ['employed', 'unemployed'];
  const educationOptions = [
    'Non-Educated',
    'High School',
    'University Bachelor',
    'College',
    "Master's Degree",
    'PhD',
    'Diploma',
    'Tawjihi',
  ];
  const disabilityTypeOptions = ['physical', 'sensory', 'intellectual', 'mental'];
  const fontSizeOptions = ['small', 'medium', 'large'];

  return (
    <div className="profile-screen">
      <div className="profile-container">
        <div className="profile-header">
          <h1 className="profile-title">{t('profile.title')}</h1>
          {!isEditing && (
            <Button
              title={t('profile.edit') || 'Edit Profile'}
              onPress={() => setIsEditing(true)}
              variant="outline"
              icon={<span>✏️</span>}
            />
          )}
        </div>

        {updateError && (
          <div className="profile-error-message">{updateError}</div>
        )}

        <div className="profile-section">
          <h2 className="profile-section-title">{t('profile.userInformation') || 'User Information'}</h2>
          
          {isEditing ? (
            <div className="profile-form">
              <Input
                label={t('profile.name') || 'Name'}
                value={formData.name || ''}
                onChange={(value) => handleInputChange('name', value)}
                error={formErrors.name}
                placeholder={t('profile.namePlaceholder') || 'Enter your name'}
              />

              <div className="input-container">
                <label className="input-label">{t('profile.email') || 'Email'}</label>
                <input
                  type="email"
                  className="input input-disabled"
                  value={user.email}
                  disabled
                  readOnly
                />
                <span className="input-hint">{t('profile.emailHint') || 'Email cannot be changed'}</span>
              </div>

              <Input
                label={t('profile.phone') || 'Phone Number'}
                value={formData.phone_number || ''}
                onChange={(value) => handleInputChange('phone_number', value)}
                error={formErrors.phone_number}
                placeholder={t('profile.phonePlaceholder') || '+962791234567'}
                type="tel"
              />

              <div className="input-container">
                <label className="input-label">{t('profile.age') || 'Age'}</label>
                <input
                  type="number"
                  className={`input ${formErrors.age ? 'input-error' : ''}`}
                  value={formData.age || ''}
                  onChange={(e) => handleInputChange('age', e.target.value ? parseInt(e.target.value) : null)}
                  placeholder={t('profile.agePlaceholder') || 'Enter your age'}
                  min="1"
                  max="120"
                />
                {formErrors.age && <span className="input-error-message">{formErrors.age}</span>}
              </div>

              <div className="input-container">
                <label className="input-label">{t('profile.dateOfBirth') || 'Date of Birth'}</label>
                <input
                  type="date"
                  className="input"
                  value={formData.date_of_birth || ''}
                  onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="input-container">
                <label className="input-label">{t('profile.gender') || 'Gender'}</label>
                <select
                  className="input"
                  value={formData.gender || ''}
                  onChange={(e) => handleInputChange('gender', e.target.value || null)}
                >
                  <option value="">{t('profile.selectGender') || 'Select Gender'}</option>
                  {genderOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label={t('profile.nationality') || 'Nationality'}
                value={formData.nationality || ''}
                onChange={(value) => handleInputChange('nationality', value)}
                placeholder={t('profile.nationalityPlaceholder') || 'Jordanian'}
              />

              <Input
                label={t('profile.country') || 'Country'}
                value={formData.country || ''}
                onChange={(value) => handleInputChange('country', value)}
                placeholder={t('profile.countryPlaceholder') || 'Jordan'}
              />

              <Input
                label={t('profile.city') || 'City'}
                value={formData.city || ''}
                onChange={(value) => handleInputChange('city', value)}
                placeholder={t('profile.cityPlaceholder') || 'Amman'}
              />

              <div className="input-container">
                <label className="input-label">{t('profile.address') || 'Address'}</label>
                <textarea
                  className="input textarea"
                  value={formData.address || ''}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder={t('profile.addressPlaceholder') || 'Enter your address'}
                  rows={3}
                />
              </div>

              <div className="input-container">
                <label className="input-label">{t('profile.employmentStatus') || 'Employment Status'}</label>
                <select
                  className="input"
                  value={formData.employment_status || ''}
                  onChange={(e) => handleInputChange('employment_status', e.target.value || null)}
                >
                  <option value="">{t('profile.selectEmployment') || 'Select Employment Status'}</option>
                  {employmentOptions.map((option) => (
                    <option key={option} value={option}>
                      {t(`profile.employment.${option}`) || option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-container">
                <label className="input-label">{t('profile.educationLevel') || 'Education Level'}</label>
                <select
                  className="input"
                  value={formData.education_level || ''}
                  onChange={(e) => handleInputChange('education_level', e.target.value || null)}
                >
                  <option value="">{t('profile.selectEducation') || 'Select Education Level'}</option>
                  {educationOptions.map((option) => (
                    <option key={option} value={option}>
                      {t(`profile.education.${option}`) || option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-container">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.has_disability === true || formData.has_disability === 1}
                    onChange={(e) => handleInputChange('has_disability', e.target.checked)}
                  />
                  <span>{t('profile.hasDisability') || 'Has Disability'}</span>
                </label>
              </div>

              {formData.has_disability && (
                <div className="input-container">
                  <label className="input-label">{t('profile.disabilityType') || 'Disability Type'}</label>
                  <select
                    className="input"
                    value={formData.disability_type || ''}
                    onChange={(e) => handleInputChange('disability_type', e.target.value || null)}
                  >
                    <option value="">{t('profile.selectDisabilityType') || 'Select Disability Type'}</option>
                    {disabilityTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {t(`profile.disability.${option}`) || option}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="profile-form-actions">
                <Button
                  title={t('common.cancel') || 'Cancel'}
                  onPress={handleCancel}
                  variant="outline"
                  disabled={isSaving}
                />
                <Button
                  title={t('common.save') || 'Save'}
                  onPress={handleSave}
                  variant="primary"
                  loading={isSaving}
                  disabled={isSaving}
                />
              </div>
            </div>
          ) : (
            <div className="profile-info">
              <div className="profile-info-item">
                <span className="profile-info-label">{t('profile.name') || 'Name'}:</span>
                <span className="profile-info-value">{user.name}</span>
              </div>
              <div className="profile-info-separator"></div>
              <div className="profile-info-item">
                <span className="profile-info-label">{t('profile.email') || 'Email'}:</span>
                <span className="profile-info-value">{user.email}</span>
              </div>
              {user.phone_number && (
                <>
                  <div className="profile-info-separator"></div>
                  <div className="profile-info-item">
                    <span className="profile-info-label">{t('profile.phone') || 'Phone'}:</span>
                    <span className="profile-info-value">{user.phone_number}</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {stats && (
          <div className="profile-section">
            <h2 className="profile-section-title">{t('profile.stats') || 'Statistics'}</h2>
            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-value">{stats.total_views}</span>
                <span className="stat-label">{t('profile.totalViews') || 'Total Views'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.total_downloads}</span>
                <span className="stat-label">{t('profile.totalDownloads') || 'Total Downloads'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.total_favorites}</span>
                <span className="stat-label">{t('profile.totalFavorites') || 'Total Favorites'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.total_ratings}</span>
                <span className="stat-label">{t('profile.totalRatings') || 'Total Ratings'}</span>
              </div>
            </div>
          </div>
        )}

        <div className="profile-actions">
          <Button
            title={i18n.language === 'en' ? 'العربية' : 'English'}
            onPress={handleLanguageChange}
            variant="outline"
            icon={<span>🌐</span>}
          />
          <Button
            title={t('profile.logout') || 'Logout'}
            onPress={handleLogout}
            variant="secondary"
            icon={<span>🚪</span>}
          />
        </div>
      </div>

      {/* Accessibility Settings Section */}
      <div className="accessibility-container">
        <h2 className="accessibility-title">{t('profile.accessibility.title') || 'Accessibility Settings'}</h2>
        
        {isLoadingSettings ? (
          <Loading message={t('common.loading')} />
        ) : (
          <div className="accessibility-settings">
            <div className="accessibility-setting-item">
              <label className="accessibility-setting-label">
                <span>{t('profile.accessibility.darkMode') || 'Dark Mode'}</span>
                <input
                  type="checkbox"
                  checked={accessibilitySettings.dark_mode || false}
                  onChange={(e) => {
                    handleAccessibilitySettingChange('dark_mode', e.target.checked);
                    handleSaveAccessibilitySettings();
                  }}
                />
              </label>
            </div>

            <div className="accessibility-setting-item">
              <label className="accessibility-setting-label">
                <span>{t('profile.accessibility.highContrast') || 'High Contrast'}</span>
                <input
                  type="checkbox"
                  checked={accessibilitySettings.high_contrast || false}
                  onChange={(e) => {
                    handleAccessibilitySettingChange('high_contrast', e.target.checked);
                    handleSaveAccessibilitySettings();
                  }}
                />
              </label>
            </div>

            <div className="accessibility-setting-item accessibility-font-size-item">
              <label className="accessibility-setting-label accessibility-font-size-label">
                <span>{t('profile.accessibility.fontSize') || 'Font Size'}</span>
              </label>
              <div className="font-size-slider-wrapper">
                <div className="font-size-slider-container">
                  <span className="font-size-letter font-size-letter-left">A</span>
                  <div className="font-size-slider-track">
                    <input
                      type="range"
                      min="0"
                      max={fontSizeOptions.length - 1}
                      step="1"
                      value={(() => {
                        const currentSize = accessibilitySettings.font_size || 'medium';
                        const index = fontSizeOptions.indexOf(currentSize);
                        return index >= 0 ? index : 1; // Default to medium (index 1) if not found
                      })()}
                      onChange={(e) => {
                        const index = parseInt(e.target.value);
                        if (index >= 0 && index < fontSizeOptions.length) {
                          const newSize = fontSizeOptions[index];
                          handleAccessibilitySettingChange('font_size', newSize);
                        }
                      }}
                      className="font-size-slider"
                      aria-label={t('profile.accessibility.fontSize') || 'Font Size'}
                      style={{
                        '--slider-progress': (() => {
                          const currentSize = accessibilitySettings.font_size || 'medium';
                          const index = fontSizeOptions.indexOf(currentSize);
                          const validIndex = index >= 0 ? index : 1;
                          // Calculate percentage: 0% for small (index 0), 50% for medium (index 1), 100% for large (index 2)
                          const maxIndex = fontSizeOptions.length - 1;
                          const percentage = maxIndex > 0 ? (validIndex / maxIndex) * 100 : 0;
                          return `${percentage}%`;
                        })()
                      } as React.CSSProperties}
                    />
                    <div className="font-size-markers">
                      <span className="font-size-marker"></span>
                      <span className="font-size-marker"></span>
                      <span className="font-size-marker"></span>
                    </div>
                  </div>
                  <span className="font-size-letter font-size-letter-right">A</span>
                </div>
                <p className="font-size-description">
                  {t('profile.accessibility.fontSizeDescription') || 'Make the text on screen smaller or larger.'}
                </p>
              </div>
            </div>

            <div className="accessibility-setting-item">
              <label className="accessibility-setting-label">
                <span>{t('profile.accessibility.screenReader') || 'Screen Reader'}</span>
                <input
                  type="checkbox"
                  checked={accessibilitySettings.screen_reader || false}
                  onChange={(e) => {
                    handleAccessibilitySettingChange('screen_reader', e.target.checked);
                    handleSaveAccessibilitySettings();
                  }}
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileScreen;
