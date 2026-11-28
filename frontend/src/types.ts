export type Status = 'Pending' | 'Approved' | 'Rejected';
export type CertificateStatus = 'Valid' | 'Revoked';

export interface Application {
  id: string;
  applicationId?: string;
  name: string;
  phone: string;
  gender: string;
  city: string;
  state: string;
  status: Status;
  submittedAt: string;
  rejectionReason?: string | null;
  certificateId?: string | null;
  certificateStatus?: CertificateStatus | null;
}

export interface Certificate {
  id: string;
  certificateId?: string;
  applicationId: string;
  name: string;
  phone: string;
  gender?: string;
  city: string;
  state: string;
  issuedAt?: string;
  issuedOn?: string;
  status: CertificateStatus;
}
