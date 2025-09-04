export function deriveRoleFromUser(user) {
    // Dummyjson doesn't have 'role' — use company.title if present, else 'Employee'
    return user?.company?.title || "Employee";
}

export function uniqueRoles(users = []) {
    const set = new Set();
    users.forEach((u) => set.add(deriveRoleFromUser(u)));
    return Array.from(set).sort();
}
