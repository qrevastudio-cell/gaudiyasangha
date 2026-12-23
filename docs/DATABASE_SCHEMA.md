# Database Schema (MySQL + Prisma)

Defined in `backend/prisma/schema.prisma`:

- **Branch**: `id`, `number` (unique 1–22), `name`, `slug` (unique), `region`, `city`, `state`, `address`, `phone?`, `email?`, `timings?`, `description`, `isActive`, `isVerified`, `createdAt`, `updatedAt`. Indexed on `region`, `isVerified`.
- **SacredCentre**: `id`, `order`, `name`, `slug` (unique), `location`, `description`, `address`, `phone?`, `timings?`, `imageKey`, `isActive`, `isVerified`. Indexed on `isVerified`.
- **Festival**: `id`, `name`, `slug` (unique), `subtitle`, `description`, `eventDate?`, `imageKey`, `isPublished`. Indexed on `isPublished`.
- **ContactEnquiry**: `id`, `name`, `email`, `phone?`, `subject`, `message`, `status`, `createdAt`. Indexed on `status`, `createdAt`.
- **Donation**: `id`, `donorName`, `donorEmail`, `category`, `amountPaise`, `currency`, `paymentOrderId` (unique), `paymentId?` (unique), `paymentStatus`, `createdAt`. Indexed on `paymentStatus`.
- **Admin**: `id`, `name`, `email` (unique), `passwordHash`, `role`, `createdAt`.
