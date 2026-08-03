const ProfileCard = ({
  title,
  children,
}) => {
  return (
    <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
      <h2 className="text-xl font-bold text-slate-900 mb-6">
        {title}
      </h2>

      {children}
    </section>
  );
};

export default ProfileCard;