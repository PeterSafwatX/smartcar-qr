import Button from '../Button';
import PasswordField from '../PasswordField';

export default function PasswordSection({
  passwordForm,
  onFieldChange,
  onSubmit,
  passwordSaving,
  passwordError,
  passwordSuccess,
}) {
  return (
    <section className="profile-section">
      <div className="profile-section-header">
        <div>
          <h2>Password &amp; Security</h2>
        </div>
      </div>
      <form className="profile-password-form" onSubmit={onSubmit}>
        <label className="profile-edit-field" htmlFor="currentPassword">
          <span className="profile-label">Current Password</span>
          <PasswordField
            id="currentPassword"
            name="currentPassword"
            className="profile-input"
            value={passwordForm.currentPassword}
            onChange={(e) => onFieldChange('currentPassword', e.target.value)}
            autoComplete="current-password"
            required
            placeholder="Enter your current password"
            showLabel="Show current password"
            hideLabel="Hide current password"
          />
        </label>

        <label className="profile-edit-field" htmlFor="newPassword">
          <span className="profile-label">New Password</span>
          <PasswordField
            id="newPassword"
            name="newPassword"
            className="profile-input"
            value={passwordForm.newPassword}
            onChange={(e) => onFieldChange('newPassword', e.target.value)}
            autoComplete="new-password"
            required
            placeholder="Enter a new password"
            showLabel="Show new password"
            hideLabel="Hide new password"
          />
        </label>

        <label className="profile-edit-field" htmlFor="confirmPassword">
          <span className="profile-label">Confirm New Password</span>
          <PasswordField
            id="confirmPassword"
            name="confirmPassword"
            className="profile-input"
            value={passwordForm.confirmPassword}
            onChange={(e) => onFieldChange('confirmPassword', e.target.value)}
            autoComplete="new-password"
            required
            placeholder="Confirm your new password"
            showLabel="Show confirm password"
            hideLabel="Hide confirm password"
          />
        </label>

        <div className="password-requirements">
          <div>
            <strong>Password must contain:</strong>
            <ul>
              <li>6+ characters</li>
              <li>1 uppercase letter</li>
              <li>1 lowercase letter</li>
              <li>1 number</li>
              <li>1 special character</li>
            </ul>
          </div>
          <Button type="submit" className="password-requirements__action" loading={passwordSaving} loadingLabel="Updating password">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            Change Password
          </Button>
        </div>
        {passwordError && <p className="state-message state-message--error">{passwordError}</p>}
        {passwordSuccess && <p className="profile-success">{passwordSuccess}</p>}
      </form>
    </section>
  );
}
