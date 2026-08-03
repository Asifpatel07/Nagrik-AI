import { UserCircle2, Pencil } from "lucide-react";

import Button from "../common/Button";

const ProfileHeader = ({
  user,
  onEdit,
}) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

        <div className="flex items-center gap-5">

          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
            <UserCircle2
              size={72}
              className="text-[#1E3A8A]"
            />
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              {user.name}
            </h1>

            <p className="mt-2 text-slate-500">
              {user.email}
            </p>

            <span className="inline-flex mt-4 rounded-full bg-green-100 text-green-700 px-3 py-1 text-xs font-semibold">
              Verified Account
            </span>

          </div>

        </div>

        <Button
          onClick={onEdit}
          leftIcon={<Pencil size={18} />}
        >
          Edit Profile
        </Button>

      </div>

    </div>
  );
};

export default ProfileHeader;