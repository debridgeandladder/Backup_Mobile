export enum UserRole {
  SERVICE_USER = "service_user",
  SERVICE_PROVIDER = "service_provider",
  ADMIN = "admin",
}
//export type UserRole = typeof UserRole[keyof typeof UserRole];

export const KycStatus = {
	PENDING: "pending",
	VERIFIED: "verified",
	FAILED: "failed",
} as const;
export type KycStatus = (typeof KycStatus)[keyof typeof KycStatus];

export type User = {
	id: string;
	role: UserRole;
	full_name: string;
	email: string;
	phone_number?: string;
	profile_image_url?: string;
	is_active: boolean;
	geo_location?: any;
	phoneverified: boolean;
	emailverified: boolean;
	lastloginat?: Date;
	googleid?: string;
	facebookid?: string;
	created_at: Date;
	updated_at: Date;
};

export type CreateUser = Omit<
	User,
	"id" | "created_at" | "updated_at" | "lastloginat"
>;
export type UpdateUser = Partial<CreateUser>;

export type ServiceProviderSpecificFields = {
	is_online: boolean;
	bio: string;
	rating_percentage: number;
	completed_jobs: number;
	service_tag_id?: string;
};

export type ServiceProvider = ServiceProviderSpecificFields & User;

export type CreateServiceProvider = Omit<
	ServiceProvider,
	"id" | "created_at" | "updated_at" | "lastloginat"
>;
export type UpdateServiceProvider = Partial<CreateServiceProvider>;
