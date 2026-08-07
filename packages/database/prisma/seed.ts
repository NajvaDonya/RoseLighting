import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function upsertRole(key: string, name: string, permissions: string[]) {
  const role = await prisma.role.upsert({
    where: { key },
    update: { name },
    create: { key, name },
  });
  for (const perm of permissions) {
    const permission = await prisma.permission.upsert({
      where: { key: perm },
      update: {},
      create: { key: perm },
    });
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: role.id, permissionId: permission.id } },
      update: {},
      create: { roleId: role.id, permissionId: permission.id },
    });
  }
  return role;
}

async function ensureCategory(
  slug: string,
  nameFa: string,
  nameEn: string,
  parentId?: string,
) {
  return prisma.category.upsert({
    where: { slug },
    update: { nameFa, nameEn, parentId, deletedAt: null },
    create: { slug, nameFa, nameEn, parentId },
  });
}

async function main() {
  const customer = await upsertRole("customer", "Customer", [
    "order:read:own",
    "cart:write:own",
  ]);
  await upsertRole("operator", "Operator", [
    "product:read:any",
    "product:update:any",
    "order:read:any",
    "inventory:read:any",
    "supplier:read:any",
  ]);
  const admin = await upsertRole("admin", "Administrator", [
    "product:create:any",
    "product:update:any",
    "product:read:any",
    "order:read:any",
    "order:update:any",
    "inventory:read:any",
    "inventory:update:any",
    "user:read:any",
    "user:update:any",
    "settings:update:any",
    "supplier:read:any",
    "supplier:create:any",
    "supplier:update:any",
  ]);

  const warehouse = await prisma.warehouse.upsert({
    where: { code: "MAIN" },
    update: { name: "انبار مرکزی" },
    create: { code: "MAIN", name: "انبار مرکزی" },
  });

  await prisma.brand.upsert({
    where: { slug: "rose-lighting" },
    update: { nameFa: "رز لایتینگ", nameEn: "Rose Lighting", deletedAt: null },
    create: { slug: "rose-lighting", nameFa: "رز لایتینگ", nameEn: "Rose Lighting" },
  });

  await prisma.supplier.updateMany({
    where: {
      id: {
        in: [
          "a0000000-0000-4000-8000-000000000001",
          "a0000000-0000-4000-8000-000000000002",
        ],
      },
      deletedAt: null,
    },
    data: { deletedAt: new Date() },
  });

  const chandelier = await ensureCategory("chandelier", "لوستر", "Chandelier");
  const linear = await ensureCategory("linear-light", "لاینر", "Linear Light");
  const wall = await ensureCategory("wall-light", "دیوارکوب", "Wall Light");
  const floor = await ensureCategory("floor-lamp", "آباژور", "Floor / Table Lamp");

  await ensureCategory("chandelier-branch", "شاخه‌ای", "Branch", chandelier.id);
  await ensureCategory("chandelier-centi", "سانتی", "Centi", chandelier.id);
  await ensureCategory("chandelier-smd", "SMD", "SMD", chandelier.id);
  await ensureCategory("linear-branch", "شاخه‌ای", "Branch", linear.id);
  await ensureCategory("linear-centi", "سانتی", "Centi", linear.id);
  await ensureCategory("linear-smd", "SMD", "SMD", linear.id);
  await ensureCategory("wall-branch", "شاخه‌ای", "Branch", wall.id);
  await ensureCategory("wall-centi", "سانتی", "Centi", wall.id);
  await ensureCategory("wall-smd", "SMD", "SMD", wall.id);
  await ensureCategory("lamp-standing", "ایستاده", "Standing", floor.id);
  await ensureCategory("lamp-table", "رومیزی", "Table", floor.id);

  const adminUser = await prisma.user.upsert({
    where: { phone: "+989121111111" },
    update: { displayName: "Admin Rose" },
    create: { phone: "+989121111111", displayName: "Admin Rose" },
  });
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: admin.id } },
    update: {},
    create: { userId: adminUser.id, roleId: admin.id },
  });
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: customer.id } },
    update: {},
    create: { userId: adminUser.id, roleId: customer.id },
  });

  await prisma.setting.upsert({
    where: { key: "installmentFeePercent" },
    update: {},
    create: { key: "installmentFeePercent", value: "0" },
  });

  console.log("RoseLighting seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
