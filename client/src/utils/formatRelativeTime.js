export const formatRelativeTime = (timestamp) => {
  const now = Date.now();

  const diff = Math.floor((now - timestamp) / 1000);

  // Less than a minute
  if (diff < 60) {
    return "Just now";
  }

  // Minutes
  if (diff < 3600) {
    const minutes = Math.floor(diff / 60);

    return `${minutes} min${minutes > 1 ? "s" : ""} ago`;
  }

  // Hours
  if (diff < 86400) {
    const hours = Math.floor(diff / 3600);

    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  }

  // Yesterday
  if (diff < 172800) {
    return "Yesterday";
  }

  // Within 7 days
  if (diff < 604800) {
    return new Date(timestamp).toLocaleDateString(undefined, {
      weekday: "long",
    });
  }

  // Older
  return new Date(timestamp).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year:
      new Date(timestamp).getFullYear() !==
      new Date().getFullYear()
        ? "numeric"
        : undefined,
  });
};