// src/pages/AccountSettings/AccountSettings.jsx
import './AccountSettings.css';

const DUMMY_USER = {
  name: 'Marry Doe',
  email: 'Marry@Gmail.Com',
  avatarUrl: 'https://i.pravatar.cc/150?img=47',
  description:
    'Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam',
};

function AccountSettings() {
  return (
    <div className="account-settings-page">
      <div className="account-settings-header">
        <h1 className="account-settings-header-title">Account Settings</h1>
      </div>

      <div className="account-settings-body">
        <div className="profile-section">
          <div className="avatar-wrapper">
            <img src={DUMMY_USER.avatarUrl} alt="User avatar" className="avatar-image" />
            <button className="camera-icon-btn" aria-label="Change profile photo">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M9 3L7.17 5H4a2 2 0 00-2 2v11a2 2 0 002 2h16a2 2 0 002-2V7a2 2 0 00-2-2h-3.17L15 3H9z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="13" r="3.5" stroke="white" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{DUMMY_USER.name}</h2>
            <p className="profile-email">{DUMMY_USER.email}</p>
          </div>
        </div>

        <p className="profile-description">{DUMMY_USER.description}</p>

        <hr className="dashed-divider" />
      </div>
    </div>
  );
}

export default AccountSettings;