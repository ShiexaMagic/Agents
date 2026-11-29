import type { CollectionConfig } from "payload";
import { fieldAdmin, groups, isAdmin, l, loggedIn } from "../shared";

/** Admin users. Roles: admin (everything) and editor (content + inbox, no user management, no deleting orders). */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: l("მომხმარებელი", "User"), plural: l("მომხმარებლები", "Users") },
  auth: { tokenExpiration: 60 * 60 * 24 * 7, maxLoginAttempts: 10, lockTime: 10 * 60 * 1000 },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "role"],
    group: groups.settings,
    description: l(
      "ვისაც აქვს მართვის პანელში შესვლის უფლება. „რედაქტორს“ შეუძლია კონტენტის და შეკვეთების მართვა, „ადმინისტრატორს“ — ასევე მომხმარებლების დამატება.",
      "People who can log in. Editors manage content and orders; admins can also manage users.",
    ),
  },
  access: {
    read: loggedIn,
    create: isAdmin,
    delete: isAdmin,
    // admins can edit anyone, editors only themselves
    update: ({ req }) => {
      const user = req.user as { id: number | string; role?: string } | null;
      if (!user) return false;
      return user.role === "admin" ? true : { id: { equals: user.id } };
    },
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "name", type: "text", label: l("სახელი", "Name") },
    {
      name: "role",
      type: "select",
      label: l("როლი", "Role"),
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      access: { update: fieldAdmin, create: fieldAdmin },
      options: [
        { value: "admin", label: l("ადმინისტრატორი", "Admin") },
        { value: "editor", label: l("რედაქტორი", "Editor") },
      ],
    },
  ],
};
