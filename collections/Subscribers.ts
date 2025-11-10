import type { CollectionConfig } from "payload";

export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  admin: {
    useAsTitle: "email",
  },
  access: {
    read: () => true, // Allow anyone to read (e.g., for internal use or admin view)
    create: () => true, // Allow anyone to create (for newsletter signup)
    update: ({ req }) => req.user?.collection === "users", // Only admin users can update
    delete: ({ req }) => req.user?.collection === "users", // Only admin users can delete
  },
  fields: [
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
    },
    {
      name: "isVerified",
      type: "checkbox",
      defaultValue: false,
      admin: {
        readOnly: true, // Only allow admin to change this
      },
    },
    {
      name: "preferences",
      type: "array",
      fields: [
        {
          name: "category",
          type: "relationship",
          relationTo: "categories", // Assuming you'll have a categories collection
        },
      ],
      admin: {
        description:
          "User's newsletter preferences (e.g., categories of posts).",
      },
    },
    {
      name: "subscribedAt",
      type: "date",
      defaultValue: () => new Date().toISOString(),
      admin: {
        readOnly: true,
      },
    },
  ],
};
