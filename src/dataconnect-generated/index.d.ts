import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateOrderData {
  order_insert: Order_Key;
}

export interface CreateOrderVariables {
  deliveryAddressId: UUIDString;
  deliveryDate: DateString;
  notes?: string | null;
  personalMessage?: string | null;
  status: string;
  totalAmount: number;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  displayName: string;
  email: string;
  phoneNumber?: string | null;
  profilePictureUrl?: string | null;
}

export interface DeliveryAddress_Key {
  id: UUIDString;
  __typename?: 'DeliveryAddress_Key';
}

export interface FlowerArrangement_Key {
  id: UUIDString;
  __typename?: 'FlowerArrangement_Key';
}

export interface GetFlowerArrangementsData {
  flowerArrangements: ({
    id: UUIDString;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    flowerTypes?: string[] | null;
    occasion?: string | null;
  } & FlowerArrangement_Key)[];
}

export interface GetMyOrdersData {
  orders: ({
    id: UUIDString;
    deliveryDate: DateString;
    status: string;
    totalAmount: number;
  } & Order_Key)[];
}

export interface OrderItem_Key {
  id: UUIDString;
  __typename?: 'OrderItem_Key';
}

export interface Order_Key {
  id: UUIDString;
  __typename?: 'Order_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface GetFlowerArrangementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetFlowerArrangementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetFlowerArrangementsData, undefined>;
  operationName: string;
}
export const getFlowerArrangementsRef: GetFlowerArrangementsRef;

export function getFlowerArrangements(): QueryPromise<GetFlowerArrangementsData, undefined>;
export function getFlowerArrangements(dc: DataConnect): QueryPromise<GetFlowerArrangementsData, undefined>;

interface CreateOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrderVariables): MutationRef<CreateOrderData, CreateOrderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOrderVariables): MutationRef<CreateOrderData, CreateOrderVariables>;
  operationName: string;
}
export const createOrderRef: CreateOrderRef;

export function createOrder(vars: CreateOrderVariables): MutationPromise<CreateOrderData, CreateOrderVariables>;
export function createOrder(dc: DataConnect, vars: CreateOrderVariables): MutationPromise<CreateOrderData, CreateOrderVariables>;

interface GetMyOrdersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyOrdersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyOrdersData, undefined>;
  operationName: string;
}
export const getMyOrdersRef: GetMyOrdersRef;

export function getMyOrders(): QueryPromise<GetMyOrdersData, undefined>;
export function getMyOrders(dc: DataConnect): QueryPromise<GetMyOrdersData, undefined>;

