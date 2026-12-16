import React, { createContext, useContext, useEffect, useState } from "react";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";
import { apiRequest, reportApiError } from "../data/api";

export type DemoRole = "applicant" | "staff";

export const STAFF_LOGIN_EMAILS = [
	"salsanabilaaa012@gmail.com",
	"230660221021@student.unsap.ac.id",
] as const;

export type SessionUser = {
	id: string;
	email: string;
	name: string;
	role: DemoRole;
	phone: string;
	address: string;
	emailNotifications: boolean;
};

type AuthContextValue = {
	user: SessionUser | null;
	loading: boolean;
	requestLoginOtp: (email: string, password: string, role: DemoRole) => Promise<void>;
	verifyLoginOtp: (email: string, role: DemoRole, code: string) => Promise<void>;
	register: (name: string, email: string, password: string, phone: string) => Promise<void>;
	requestPasswordResetOtp: (email: string) => Promise<void>;
	resetPassword: (email: string, code: string, password: string) => Promise<DemoRole>;
	updateProfile: (details: { phone: string; address: string }) => Promise<void>;
	updateEmailNotifications: (enabled: boolean) => Promise<void>;
	changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
	logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
	const [user, setUser] = useState<SessionUser | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let active = true;
		apiRequest<{ user: SessionUser }>("/auth/me")
			.then((response) => {
				if (active) setUser(response.user);
			})
			.catch((error: unknown) => {
				if (active && !(error instanceof Error && "status" in error && error.status === 401)) {
					reportApiError(error);
				}
			})
			.finally(() => {
				if (active) setLoading(false);
			});
		return () => { active = false; };
	}, []);

	const requestLoginOtp = async (email: string, password: string, role: DemoRole) => {
		await apiRequest("/auth/login/request-otp", {
			method: "POST",
			body: JSON.stringify({ email, password, role }),
		});
	};

	const verifyLoginOtp = async (email: string, role: DemoRole, code: string) => {
		const response = await apiRequest<{ user: SessionUser }>("/auth/login/verify-otp", {
			method: "POST",
			body: JSON.stringify({ email, role, code }),
		});
		setUser(response.user);
	};

	const register = async (name: string, email: string, password: string, phone: string) => {
		await apiRequest("/auth/register", {
			method: "POST",
			body: JSON.stringify({ name, email, password, phone }),
		});
	};

	const requestPasswordResetOtp = async (email: string) => {
		await apiRequest("/auth/password-reset/request", {
			method: "POST",
			body: JSON.stringify({ email }),
		});
	};

	const resetPassword = async (email: string, code: string, password: string) => {
		const response = await apiRequest<{ role: DemoRole }>("/auth/password-reset/confirm", {
			method: "POST",
			body: JSON.stringify({ email, code, password }),
		});
		return response.role;
	};

	const updateProfile = async (details: { phone: string; address: string }) => {
		const response = await apiRequest<{ user: SessionUser }>("/auth/profile", {
			method: "PATCH",
			body: JSON.stringify(details),
		});
		setUser(response.user);
	};

	const updateEmailNotifications = async (enabled: boolean) => {
		const response = await apiRequest<{ user: SessionUser }>("/auth/profile", {
			method: "PATCH",
			body: JSON.stringify({ emailNotifications: enabled }),
		});
		setUser(response.user);
	};

	const changePassword = async (currentPassword: string, newPassword: string) => {
		await apiRequest("/auth/password/change", {
			method: "POST",
			body: JSON.stringify({ currentPassword, newPassword }),
		});
	};

	const logout = async () => {
		try {
			await apiRequest("/auth/logout", { method: "POST" });
		} finally {
			setUser(null);
		}
	};

	return (
		<AuthContext.Provider value={{
			user,
			loading,
			requestLoginOtp,
			verifyLoginOtp,
			register,
			requestPasswordResetOtp,
			resetPassword,
			updateProfile,
			updateEmailNotifications,
			changePassword,
			logout,
		}}>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth harus digunakan di dalam AuthProvider.");
	}
	return context;
}

export function RequireRole({
	role,
	children,
}: PropsWithChildren<{ role: DemoRole }>) {
	const { user, loading } = useAuth();
	if (loading) return <main className="p-8 text-center text-slate-600">Memuat sesi akun...</main>;
	if (!user || user.role !== role) {
		return <Navigate to={role === "staff" ? "/A06MasukPetugas" : "/A01MasukPelamar"} replace />;
	}
	return <>{children}</>;
}

export function LogoutRoute() {
	const { logout } = useAuth();
	useEffect(() => {
		void logout().catch(reportApiError);
	}, []);
	return <Navigate to="/" replace />;
}
