import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BudgetRange {
    max: bigint;
    min: bigint;
}
export interface Inquiry {
    id: bigint;
    city: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phoneNumber: string;
    budget: BudgetRange;
    eventType: EventType;
}
export enum EventType {
    other = "other",
    wedding = "wedding",
    groupTour = "groupTour",
    corporate = "corporate"
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<Inquiry>>;
    getTotalInquiries(): Promise<bigint>;
    submitInquiry(name: string, city: string, budget: BudgetRange, eventType: EventType, phoneNumber: string, email: string, message: string): Promise<bigint>;
    subscribeToNewsletter(email: string): Promise<void>;
}
