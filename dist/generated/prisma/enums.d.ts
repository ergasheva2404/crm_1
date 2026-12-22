export declare const Roles: {
    readonly superadmin: "superadmin";
    readonly admin: "admin";
    readonly teacher: "teacher";
    readonly student: "student";
    readonly creator: "creator";
};
export type Roles = (typeof Roles)[keyof typeof Roles];
export declare const Status: {
    readonly active: "active";
    readonly inactive: "inactive";
    readonly freeze: "freeze";
};
export type Status = (typeof Status)[keyof typeof Status];
export declare const Gender: {
    readonly male: "male";
    readonly female: "female";
};
export type Gender = (typeof Gender)[keyof typeof Gender];
