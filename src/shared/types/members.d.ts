export interface IMember {
  id: string;
  userId: string;
  surname: string | null;
  birthDate: string;
  phone: string | null;
  address: string;
  postalCode: string;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
