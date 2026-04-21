export function getUserDisplayName(email: string) {
  const prefix = email.split("@")[0] ?? "";
  const normalized = prefix.replace(/[._-]+/g, " ").trim();

  if (!normalized) {
    return "Team Member";
  }

  return normalized
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getInitials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "TM"
  );
}
