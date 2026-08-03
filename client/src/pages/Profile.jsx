import { useState } from "react";

import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileCard from "../components/profile/ProfileCard";
import ProfileInfoItem from "../components/profile/ProfileInfoItem";
import EditProfileModal from "../components/profile/EditProfileModal";
import ChangePasswordModal from "../components/profile/ChangePasswordModal";
import PreferenceCard from "../components/profile/PreferenceCard";
import LogoutDialog from "../components/profile/LogoutDialog";
import { refreshCurrentUser } from "../utils/auth";
import { useAuth } from "../hooks/useAuth";

const Profile = () => {
  
  const {
    user,
    refreshUser
  } = useAuth();
  const [editOpen, setEditOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const handleEdit = () => {
    setEditOpen(true);
  };

  const handleSave = () => {
    refreshUser();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 md:px-6">

      <div className="max-w-6xl mx-auto space-y-8">

        <ProfileHeader
          user={user}
          onEdit={handleEdit}
        />

        <ProfileCard title="Personal Information">

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <ProfileInfoItem
              label="Full Name"
              value={user.name}
            />

            <ProfileInfoItem
              label="Email"
              value={user.email}
            />

            <ProfileInfoItem
              label="Phone"
              value={user.phone}
            />

            <ProfileInfoItem
              label="State"
              value={user.state}
            />

            <ProfileInfoItem
              label="District"
              value={user.district}
            />

            <ProfileInfoItem
              label="Member Since"
              value={user.joined}
            />

          </div>

        </ProfileCard>

        <PreferenceCard />

        <ProfileCard title="Security">

          <div className="space-y-3">

            <button onClick={() => setPasswordOpen(true)}
              className="w-full rounded-2xl border border-slate-200 p-4 text-left hover:bg-slate-50 transition">
              Change Password
            </button>

            <button onClick={() => setLogoutOpen(true)}
              className="w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-left text-red-600 hover:bg-red-100 transition">
              Logout
            </button>

          </div>

        </ProfileCard>

      </div>
      <EditProfileModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        user={user}
        onSave={handleSave}
      />
      <ChangePasswordModal
        open={passwordOpen}
        onClose={() => setPasswordOpen(false)}
      />
      <LogoutDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
      />
    </div>
  );
};

export default Profile;