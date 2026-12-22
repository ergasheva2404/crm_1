import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BranchesModel = runtime.Types.Result.DefaultSelection<Prisma.$BranchesPayload>;
export type AggregateBranches = {
    _count: BranchesCountAggregateOutputType | null;
    _avg: BranchesAvgAggregateOutputType | null;
    _sum: BranchesSumAggregateOutputType | null;
    _min: BranchesMinAggregateOutputType | null;
    _max: BranchesMaxAggregateOutputType | null;
};
export type BranchesAvgAggregateOutputType = {
    id: number | null;
    center_id: number | null;
};
export type BranchesSumAggregateOutputType = {
    id: number | null;
    center_id: number | null;
};
export type BranchesMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    phone: string | null;
    address: string | null;
    center_id: number | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type BranchesMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    phone: string | null;
    address: string | null;
    center_id: number | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type BranchesCountAggregateOutputType = {
    id: number;
    name: number;
    phone: number;
    address: number;
    center_id: number;
    status: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type BranchesAvgAggregateInputType = {
    id?: true;
    center_id?: true;
};
export type BranchesSumAggregateInputType = {
    id?: true;
    center_id?: true;
};
export type BranchesMinAggregateInputType = {
    id?: true;
    name?: true;
    phone?: true;
    address?: true;
    center_id?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type BranchesMaxAggregateInputType = {
    id?: true;
    name?: true;
    phone?: true;
    address?: true;
    center_id?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type BranchesCountAggregateInputType = {
    id?: true;
    name?: true;
    phone?: true;
    address?: true;
    center_id?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type BranchesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchesWhereInput;
    orderBy?: Prisma.BranchesOrderByWithRelationInput | Prisma.BranchesOrderByWithRelationInput[];
    cursor?: Prisma.BranchesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BranchesCountAggregateInputType;
    _avg?: BranchesAvgAggregateInputType;
    _sum?: BranchesSumAggregateInputType;
    _min?: BranchesMinAggregateInputType;
    _max?: BranchesMaxAggregateInputType;
};
export type GetBranchesAggregateType<T extends BranchesAggregateArgs> = {
    [P in keyof T & keyof AggregateBranches]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBranches[P]> : Prisma.GetScalarType<T[P], AggregateBranches[P]>;
};
export type BranchesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchesWhereInput;
    orderBy?: Prisma.BranchesOrderByWithAggregationInput | Prisma.BranchesOrderByWithAggregationInput[];
    by: Prisma.BranchesScalarFieldEnum[] | Prisma.BranchesScalarFieldEnum;
    having?: Prisma.BranchesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BranchesCountAggregateInputType | true;
    _avg?: BranchesAvgAggregateInputType;
    _sum?: BranchesSumAggregateInputType;
    _min?: BranchesMinAggregateInputType;
    _max?: BranchesMaxAggregateInputType;
};
export type BranchesGroupByOutputType = {
    id: number;
    name: string;
    phone: string;
    address: string;
    center_id: number;
    status: $Enums.Status;
    created_at: Date;
    updated_at: Date;
    _count: BranchesCountAggregateOutputType | null;
    _avg: BranchesAvgAggregateOutputType | null;
    _sum: BranchesSumAggregateOutputType | null;
    _min: BranchesMinAggregateOutputType | null;
    _max: BranchesMaxAggregateOutputType | null;
};
export type GetBranchesGroupByPayload<T extends BranchesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BranchesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BranchesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BranchesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BranchesGroupByOutputType[P]>;
}>>;
export type BranchesWhereInput = {
    AND?: Prisma.BranchesWhereInput | Prisma.BranchesWhereInput[];
    OR?: Prisma.BranchesWhereInput[];
    NOT?: Prisma.BranchesWhereInput | Prisma.BranchesWhereInput[];
    id?: Prisma.IntFilter<"Branches"> | number;
    name?: Prisma.StringFilter<"Branches"> | string;
    phone?: Prisma.StringFilter<"Branches"> | string;
    address?: Prisma.StringFilter<"Branches"> | string;
    center_id?: Prisma.IntFilter<"Branches"> | number;
    status?: Prisma.EnumStatusFilter<"Branches"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Branches"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Branches"> | Date | string;
    center?: Prisma.XOR<Prisma.CenterScalarRelationFilter, Prisma.CenterWhereInput>;
    users?: Prisma.UserListRelationFilter;
    courses?: Prisma.CoursesListRelationFilter;
    rooms?: Prisma.RoomListRelationFilter;
};
export type BranchesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    center?: Prisma.CenterOrderByWithRelationInput;
    users?: Prisma.UserOrderByRelationAggregateInput;
    courses?: Prisma.CoursesOrderByRelationAggregateInput;
    rooms?: Prisma.RoomOrderByRelationAggregateInput;
};
export type BranchesWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    phone?: string;
    AND?: Prisma.BranchesWhereInput | Prisma.BranchesWhereInput[];
    OR?: Prisma.BranchesWhereInput[];
    NOT?: Prisma.BranchesWhereInput | Prisma.BranchesWhereInput[];
    address?: Prisma.StringFilter<"Branches"> | string;
    center_id?: Prisma.IntFilter<"Branches"> | number;
    status?: Prisma.EnumStatusFilter<"Branches"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Branches"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Branches"> | Date | string;
    center?: Prisma.XOR<Prisma.CenterScalarRelationFilter, Prisma.CenterWhereInput>;
    users?: Prisma.UserListRelationFilter;
    courses?: Prisma.CoursesListRelationFilter;
    rooms?: Prisma.RoomListRelationFilter;
}, "id" | "name" | "phone">;
export type BranchesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.BranchesCountOrderByAggregateInput;
    _avg?: Prisma.BranchesAvgOrderByAggregateInput;
    _max?: Prisma.BranchesMaxOrderByAggregateInput;
    _min?: Prisma.BranchesMinOrderByAggregateInput;
    _sum?: Prisma.BranchesSumOrderByAggregateInput;
};
export type BranchesScalarWhereWithAggregatesInput = {
    AND?: Prisma.BranchesScalarWhereWithAggregatesInput | Prisma.BranchesScalarWhereWithAggregatesInput[];
    OR?: Prisma.BranchesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BranchesScalarWhereWithAggregatesInput | Prisma.BranchesScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Branches"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Branches"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"Branches"> | string;
    address?: Prisma.StringWithAggregatesFilter<"Branches"> | string;
    center_id?: Prisma.IntWithAggregatesFilter<"Branches"> | number;
    status?: Prisma.EnumStatusWithAggregatesFilter<"Branches"> | $Enums.Status;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Branches"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"Branches"> | Date | string;
};
export type BranchesCreateInput = {
    name: string;
    phone: string;
    address: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    center: Prisma.CenterCreateNestedOneWithoutBranchesInput;
    users?: Prisma.UserCreateNestedManyWithoutBranchInput;
    courses?: Prisma.CoursesCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutBranchInput;
};
export type BranchesUncheckedCreateInput = {
    id?: number;
    name: string;
    phone: string;
    address: string;
    center_id: number;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutBranchInput;
    courses?: Prisma.CoursesUncheckedCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchesUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    center?: Prisma.CenterUpdateOneRequiredWithoutBranchesNestedInput;
    users?: Prisma.UserUpdateManyWithoutBranchNestedInput;
    courses?: Prisma.CoursesUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutBranchNestedInput;
};
export type BranchesUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    center_id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutBranchNestedInput;
    courses?: Prisma.CoursesUncheckedUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchesCreateManyInput = {
    id?: number;
    name: string;
    phone: string;
    address: string;
    center_id: number;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type BranchesUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BranchesUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    center_id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BranchesListRelationFilter = {
    every?: Prisma.BranchesWhereInput;
    some?: Prisma.BranchesWhereInput;
    none?: Prisma.BranchesWhereInput;
};
export type BranchesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BranchesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type BranchesAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
};
export type BranchesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type BranchesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type BranchesSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
};
export type BranchesScalarRelationFilter = {
    is?: Prisma.BranchesWhereInput;
    isNot?: Prisma.BranchesWhereInput;
};
export type BranchesCreateNestedManyWithoutCenterInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutCenterInput, Prisma.BranchesUncheckedCreateWithoutCenterInput> | Prisma.BranchesCreateWithoutCenterInput[] | Prisma.BranchesUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutCenterInput | Prisma.BranchesCreateOrConnectWithoutCenterInput[];
    createMany?: Prisma.BranchesCreateManyCenterInputEnvelope;
    connect?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
};
export type BranchesUncheckedCreateNestedManyWithoutCenterInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutCenterInput, Prisma.BranchesUncheckedCreateWithoutCenterInput> | Prisma.BranchesCreateWithoutCenterInput[] | Prisma.BranchesUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutCenterInput | Prisma.BranchesCreateOrConnectWithoutCenterInput[];
    createMany?: Prisma.BranchesCreateManyCenterInputEnvelope;
    connect?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
};
export type BranchesUpdateManyWithoutCenterNestedInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutCenterInput, Prisma.BranchesUncheckedCreateWithoutCenterInput> | Prisma.BranchesCreateWithoutCenterInput[] | Prisma.BranchesUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutCenterInput | Prisma.BranchesCreateOrConnectWithoutCenterInput[];
    upsert?: Prisma.BranchesUpsertWithWhereUniqueWithoutCenterInput | Prisma.BranchesUpsertWithWhereUniqueWithoutCenterInput[];
    createMany?: Prisma.BranchesCreateManyCenterInputEnvelope;
    set?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    disconnect?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    delete?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    connect?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    update?: Prisma.BranchesUpdateWithWhereUniqueWithoutCenterInput | Prisma.BranchesUpdateWithWhereUniqueWithoutCenterInput[];
    updateMany?: Prisma.BranchesUpdateManyWithWhereWithoutCenterInput | Prisma.BranchesUpdateManyWithWhereWithoutCenterInput[];
    deleteMany?: Prisma.BranchesScalarWhereInput | Prisma.BranchesScalarWhereInput[];
};
export type BranchesUncheckedUpdateManyWithoutCenterNestedInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutCenterInput, Prisma.BranchesUncheckedCreateWithoutCenterInput> | Prisma.BranchesCreateWithoutCenterInput[] | Prisma.BranchesUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutCenterInput | Prisma.BranchesCreateOrConnectWithoutCenterInput[];
    upsert?: Prisma.BranchesUpsertWithWhereUniqueWithoutCenterInput | Prisma.BranchesUpsertWithWhereUniqueWithoutCenterInput[];
    createMany?: Prisma.BranchesCreateManyCenterInputEnvelope;
    set?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    disconnect?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    delete?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    connect?: Prisma.BranchesWhereUniqueInput | Prisma.BranchesWhereUniqueInput[];
    update?: Prisma.BranchesUpdateWithWhereUniqueWithoutCenterInput | Prisma.BranchesUpdateWithWhereUniqueWithoutCenterInput[];
    updateMany?: Prisma.BranchesUpdateManyWithWhereWithoutCenterInput | Prisma.BranchesUpdateManyWithWhereWithoutCenterInput[];
    deleteMany?: Prisma.BranchesScalarWhereInput | Prisma.BranchesScalarWhereInput[];
};
export type BranchesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutUsersInput, Prisma.BranchesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.BranchesWhereUniqueInput;
};
export type BranchesUpdateOneRequiredWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutUsersInput, Prisma.BranchesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.BranchesUpsertWithoutUsersInput;
    connect?: Prisma.BranchesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BranchesUpdateToOneWithWhereWithoutUsersInput, Prisma.BranchesUpdateWithoutUsersInput>, Prisma.BranchesUncheckedUpdateWithoutUsersInput>;
};
export type BranchesCreateNestedOneWithoutCoursesInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutCoursesInput, Prisma.BranchesUncheckedCreateWithoutCoursesInput>;
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutCoursesInput;
    connect?: Prisma.BranchesWhereUniqueInput;
};
export type BranchesUpdateOneRequiredWithoutCoursesNestedInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutCoursesInput, Prisma.BranchesUncheckedCreateWithoutCoursesInput>;
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutCoursesInput;
    upsert?: Prisma.BranchesUpsertWithoutCoursesInput;
    connect?: Prisma.BranchesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BranchesUpdateToOneWithWhereWithoutCoursesInput, Prisma.BranchesUpdateWithoutCoursesInput>, Prisma.BranchesUncheckedUpdateWithoutCoursesInput>;
};
export type BranchesCreateNestedOneWithoutRoomsInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutRoomsInput, Prisma.BranchesUncheckedCreateWithoutRoomsInput>;
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutRoomsInput;
    connect?: Prisma.BranchesWhereUniqueInput;
};
export type BranchesUpdateOneRequiredWithoutRoomsNestedInput = {
    create?: Prisma.XOR<Prisma.BranchesCreateWithoutRoomsInput, Prisma.BranchesUncheckedCreateWithoutRoomsInput>;
    connectOrCreate?: Prisma.BranchesCreateOrConnectWithoutRoomsInput;
    upsert?: Prisma.BranchesUpsertWithoutRoomsInput;
    connect?: Prisma.BranchesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BranchesUpdateToOneWithWhereWithoutRoomsInput, Prisma.BranchesUpdateWithoutRoomsInput>, Prisma.BranchesUncheckedUpdateWithoutRoomsInput>;
};
export type BranchesCreateWithoutCenterInput = {
    name: string;
    phone: string;
    address: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    users?: Prisma.UserCreateNestedManyWithoutBranchInput;
    courses?: Prisma.CoursesCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutBranchInput;
};
export type BranchesUncheckedCreateWithoutCenterInput = {
    id?: number;
    name: string;
    phone: string;
    address: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutBranchInput;
    courses?: Prisma.CoursesUncheckedCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchesCreateOrConnectWithoutCenterInput = {
    where: Prisma.BranchesWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutCenterInput, Prisma.BranchesUncheckedCreateWithoutCenterInput>;
};
export type BranchesCreateManyCenterInputEnvelope = {
    data: Prisma.BranchesCreateManyCenterInput | Prisma.BranchesCreateManyCenterInput[];
    skipDuplicates?: boolean;
};
export type BranchesUpsertWithWhereUniqueWithoutCenterInput = {
    where: Prisma.BranchesWhereUniqueInput;
    update: Prisma.XOR<Prisma.BranchesUpdateWithoutCenterInput, Prisma.BranchesUncheckedUpdateWithoutCenterInput>;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutCenterInput, Prisma.BranchesUncheckedCreateWithoutCenterInput>;
};
export type BranchesUpdateWithWhereUniqueWithoutCenterInput = {
    where: Prisma.BranchesWhereUniqueInput;
    data: Prisma.XOR<Prisma.BranchesUpdateWithoutCenterInput, Prisma.BranchesUncheckedUpdateWithoutCenterInput>;
};
export type BranchesUpdateManyWithWhereWithoutCenterInput = {
    where: Prisma.BranchesScalarWhereInput;
    data: Prisma.XOR<Prisma.BranchesUpdateManyMutationInput, Prisma.BranchesUncheckedUpdateManyWithoutCenterInput>;
};
export type BranchesScalarWhereInput = {
    AND?: Prisma.BranchesScalarWhereInput | Prisma.BranchesScalarWhereInput[];
    OR?: Prisma.BranchesScalarWhereInput[];
    NOT?: Prisma.BranchesScalarWhereInput | Prisma.BranchesScalarWhereInput[];
    id?: Prisma.IntFilter<"Branches"> | number;
    name?: Prisma.StringFilter<"Branches"> | string;
    phone?: Prisma.StringFilter<"Branches"> | string;
    address?: Prisma.StringFilter<"Branches"> | string;
    center_id?: Prisma.IntFilter<"Branches"> | number;
    status?: Prisma.EnumStatusFilter<"Branches"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Branches"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Branches"> | Date | string;
};
export type BranchesCreateWithoutUsersInput = {
    name: string;
    phone: string;
    address: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    center: Prisma.CenterCreateNestedOneWithoutBranchesInput;
    courses?: Prisma.CoursesCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutBranchInput;
};
export type BranchesUncheckedCreateWithoutUsersInput = {
    id?: number;
    name: string;
    phone: string;
    address: string;
    center_id: number;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    courses?: Prisma.CoursesUncheckedCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchesCreateOrConnectWithoutUsersInput = {
    where: Prisma.BranchesWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutUsersInput, Prisma.BranchesUncheckedCreateWithoutUsersInput>;
};
export type BranchesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.BranchesUpdateWithoutUsersInput, Prisma.BranchesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutUsersInput, Prisma.BranchesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.BranchesWhereInput;
};
export type BranchesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.BranchesWhereInput;
    data: Prisma.XOR<Prisma.BranchesUpdateWithoutUsersInput, Prisma.BranchesUncheckedUpdateWithoutUsersInput>;
};
export type BranchesUpdateWithoutUsersInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    center?: Prisma.CenterUpdateOneRequiredWithoutBranchesNestedInput;
    courses?: Prisma.CoursesUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutBranchNestedInput;
};
export type BranchesUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    center_id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courses?: Prisma.CoursesUncheckedUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchesCreateWithoutCoursesInput = {
    name: string;
    phone: string;
    address: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    center: Prisma.CenterCreateNestedOneWithoutBranchesInput;
    users?: Prisma.UserCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutBranchInput;
};
export type BranchesUncheckedCreateWithoutCoursesInput = {
    id?: number;
    name: string;
    phone: string;
    address: string;
    center_id: number;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutBranchInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchesCreateOrConnectWithoutCoursesInput = {
    where: Prisma.BranchesWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutCoursesInput, Prisma.BranchesUncheckedCreateWithoutCoursesInput>;
};
export type BranchesUpsertWithoutCoursesInput = {
    update: Prisma.XOR<Prisma.BranchesUpdateWithoutCoursesInput, Prisma.BranchesUncheckedUpdateWithoutCoursesInput>;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutCoursesInput, Prisma.BranchesUncheckedCreateWithoutCoursesInput>;
    where?: Prisma.BranchesWhereInput;
};
export type BranchesUpdateToOneWithWhereWithoutCoursesInput = {
    where?: Prisma.BranchesWhereInput;
    data: Prisma.XOR<Prisma.BranchesUpdateWithoutCoursesInput, Prisma.BranchesUncheckedUpdateWithoutCoursesInput>;
};
export type BranchesUpdateWithoutCoursesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    center?: Prisma.CenterUpdateOneRequiredWithoutBranchesNestedInput;
    users?: Prisma.UserUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutBranchNestedInput;
};
export type BranchesUncheckedUpdateWithoutCoursesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    center_id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchesCreateWithoutRoomsInput = {
    name: string;
    phone: string;
    address: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    center: Prisma.CenterCreateNestedOneWithoutBranchesInput;
    users?: Prisma.UserCreateNestedManyWithoutBranchInput;
    courses?: Prisma.CoursesCreateNestedManyWithoutBranchInput;
};
export type BranchesUncheckedCreateWithoutRoomsInput = {
    id?: number;
    name: string;
    phone: string;
    address: string;
    center_id: number;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutBranchInput;
    courses?: Prisma.CoursesUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchesCreateOrConnectWithoutRoomsInput = {
    where: Prisma.BranchesWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutRoomsInput, Prisma.BranchesUncheckedCreateWithoutRoomsInput>;
};
export type BranchesUpsertWithoutRoomsInput = {
    update: Prisma.XOR<Prisma.BranchesUpdateWithoutRoomsInput, Prisma.BranchesUncheckedUpdateWithoutRoomsInput>;
    create: Prisma.XOR<Prisma.BranchesCreateWithoutRoomsInput, Prisma.BranchesUncheckedCreateWithoutRoomsInput>;
    where?: Prisma.BranchesWhereInput;
};
export type BranchesUpdateToOneWithWhereWithoutRoomsInput = {
    where?: Prisma.BranchesWhereInput;
    data: Prisma.XOR<Prisma.BranchesUpdateWithoutRoomsInput, Prisma.BranchesUncheckedUpdateWithoutRoomsInput>;
};
export type BranchesUpdateWithoutRoomsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    center?: Prisma.CenterUpdateOneRequiredWithoutBranchesNestedInput;
    users?: Prisma.UserUpdateManyWithoutBranchNestedInput;
    courses?: Prisma.CoursesUpdateManyWithoutBranchNestedInput;
};
export type BranchesUncheckedUpdateWithoutRoomsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    center_id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutBranchNestedInput;
    courses?: Prisma.CoursesUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchesCreateManyCenterInput = {
    id?: number;
    name: string;
    phone: string;
    address: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type BranchesUpdateWithoutCenterInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.UserUpdateManyWithoutBranchNestedInput;
    courses?: Prisma.CoursesUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutBranchNestedInput;
};
export type BranchesUncheckedUpdateWithoutCenterInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutBranchNestedInput;
    courses?: Prisma.CoursesUncheckedUpdateManyWithoutBranchNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchesUncheckedUpdateManyWithoutCenterInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BranchesCountOutputType = {
    users: number;
    courses: number;
    rooms: number;
};
export type BranchesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | BranchesCountOutputTypeCountUsersArgs;
    courses?: boolean | BranchesCountOutputTypeCountCoursesArgs;
    rooms?: boolean | BranchesCountOutputTypeCountRoomsArgs;
};
export type BranchesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesCountOutputTypeSelect<ExtArgs> | null;
};
export type BranchesCountOutputTypeCountUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
export type BranchesCountOutputTypeCountCoursesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CoursesWhereInput;
};
export type BranchesCountOutputTypeCountRoomsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomWhereInput;
};
export type BranchesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    address?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.Branches$usersArgs<ExtArgs>;
    courses?: boolean | Prisma.Branches$coursesArgs<ExtArgs>;
    rooms?: boolean | Prisma.Branches$roomsArgs<ExtArgs>;
    _count?: boolean | Prisma.BranchesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branches"]>;
export type BranchesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    address?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branches"]>;
export type BranchesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    address?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branches"]>;
export type BranchesSelectScalar = {
    id?: boolean;
    name?: boolean;
    phone?: boolean;
    address?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type BranchesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "phone" | "address" | "center_id" | "status" | "created_at" | "updated_at", ExtArgs["result"]["branches"]>;
export type BranchesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.Branches$usersArgs<ExtArgs>;
    courses?: boolean | Prisma.Branches$coursesArgs<ExtArgs>;
    rooms?: boolean | Prisma.Branches$roomsArgs<ExtArgs>;
    _count?: boolean | Prisma.BranchesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type BranchesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
};
export type BranchesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
};
export type $BranchesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Branches";
    objects: {
        center: Prisma.$CenterPayload<ExtArgs>;
        users: Prisma.$UserPayload<ExtArgs>[];
        courses: Prisma.$CoursesPayload<ExtArgs>[];
        rooms: Prisma.$RoomPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        phone: string;
        address: string;
        center_id: number;
        status: $Enums.Status;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["branches"]>;
    composites: {};
};
export type BranchesGetPayload<S extends boolean | null | undefined | BranchesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BranchesPayload, S>;
export type BranchesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BranchesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BranchesCountAggregateInputType | true;
};
export interface BranchesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Branches'];
        meta: {
            name: 'Branches';
        };
    };
    findUnique<T extends BranchesFindUniqueArgs>(args: Prisma.SelectSubset<T, BranchesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BranchesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BranchesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BranchesFindFirstArgs>(args?: Prisma.SelectSubset<T, BranchesFindFirstArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BranchesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BranchesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BranchesFindManyArgs>(args?: Prisma.SelectSubset<T, BranchesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BranchesCreateArgs>(args: Prisma.SelectSubset<T, BranchesCreateArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BranchesCreateManyArgs>(args?: Prisma.SelectSubset<T, BranchesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BranchesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BranchesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BranchesDeleteArgs>(args: Prisma.SelectSubset<T, BranchesDeleteArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BranchesUpdateArgs>(args: Prisma.SelectSubset<T, BranchesUpdateArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BranchesDeleteManyArgs>(args?: Prisma.SelectSubset<T, BranchesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BranchesUpdateManyArgs>(args: Prisma.SelectSubset<T, BranchesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BranchesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BranchesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BranchesUpsertArgs>(args: Prisma.SelectSubset<T, BranchesUpsertArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BranchesCountArgs>(args?: Prisma.Subset<T, BranchesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BranchesCountAggregateOutputType> : number>;
    aggregate<T extends BranchesAggregateArgs>(args: Prisma.Subset<T, BranchesAggregateArgs>): Prisma.PrismaPromise<GetBranchesAggregateType<T>>;
    groupBy<T extends BranchesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BranchesGroupByArgs['orderBy'];
    } : {
        orderBy?: BranchesGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BranchesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBranchesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BranchesFieldRefs;
}
export interface Prisma__BranchesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    center<T extends Prisma.CenterDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CenterDefaultArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users<T extends Prisma.Branches$usersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Branches$usersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    courses<T extends Prisma.Branches$coursesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Branches$coursesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    rooms<T extends Prisma.Branches$roomsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Branches$roomsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BranchesFieldRefs {
    readonly id: Prisma.FieldRef<"Branches", 'Int'>;
    readonly name: Prisma.FieldRef<"Branches", 'String'>;
    readonly phone: Prisma.FieldRef<"Branches", 'String'>;
    readonly address: Prisma.FieldRef<"Branches", 'String'>;
    readonly center_id: Prisma.FieldRef<"Branches", 'Int'>;
    readonly status: Prisma.FieldRef<"Branches", 'Status'>;
    readonly created_at: Prisma.FieldRef<"Branches", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"Branches", 'DateTime'>;
}
export type BranchesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    where: Prisma.BranchesWhereUniqueInput;
};
export type BranchesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    where: Prisma.BranchesWhereUniqueInput;
};
export type BranchesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    where?: Prisma.BranchesWhereInput;
    orderBy?: Prisma.BranchesOrderByWithRelationInput | Prisma.BranchesOrderByWithRelationInput[];
    cursor?: Prisma.BranchesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BranchesScalarFieldEnum | Prisma.BranchesScalarFieldEnum[];
};
export type BranchesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    where?: Prisma.BranchesWhereInput;
    orderBy?: Prisma.BranchesOrderByWithRelationInput | Prisma.BranchesOrderByWithRelationInput[];
    cursor?: Prisma.BranchesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BranchesScalarFieldEnum | Prisma.BranchesScalarFieldEnum[];
};
export type BranchesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    where?: Prisma.BranchesWhereInput;
    orderBy?: Prisma.BranchesOrderByWithRelationInput | Prisma.BranchesOrderByWithRelationInput[];
    cursor?: Prisma.BranchesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BranchesScalarFieldEnum | Prisma.BranchesScalarFieldEnum[];
};
export type BranchesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BranchesCreateInput, Prisma.BranchesUncheckedCreateInput>;
};
export type BranchesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BranchesCreateManyInput | Prisma.BranchesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BranchesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    data: Prisma.BranchesCreateManyInput | Prisma.BranchesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BranchesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BranchesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BranchesUpdateInput, Prisma.BranchesUncheckedUpdateInput>;
    where: Prisma.BranchesWhereUniqueInput;
};
export type BranchesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BranchesUpdateManyMutationInput, Prisma.BranchesUncheckedUpdateManyInput>;
    where?: Prisma.BranchesWhereInput;
    limit?: number;
};
export type BranchesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BranchesUpdateManyMutationInput, Prisma.BranchesUncheckedUpdateManyInput>;
    where?: Prisma.BranchesWhereInput;
    limit?: number;
    include?: Prisma.BranchesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BranchesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    where: Prisma.BranchesWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchesCreateInput, Prisma.BranchesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BranchesUpdateInput, Prisma.BranchesUncheckedUpdateInput>;
};
export type BranchesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
    where: Prisma.BranchesWhereUniqueInput;
};
export type BranchesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchesWhereInput;
    limit?: number;
};
export type Branches$usersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type Branches$coursesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
    where?: Prisma.CoursesWhereInput;
    orderBy?: Prisma.CoursesOrderByWithRelationInput | Prisma.CoursesOrderByWithRelationInput[];
    cursor?: Prisma.CoursesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CoursesScalarFieldEnum | Prisma.CoursesScalarFieldEnum[];
};
export type Branches$roomsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomSelect<ExtArgs> | null;
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where?: Prisma.RoomWhereInput;
    orderBy?: Prisma.RoomOrderByWithRelationInput | Prisma.RoomOrderByWithRelationInput[];
    cursor?: Prisma.RoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomScalarFieldEnum | Prisma.RoomScalarFieldEnum[];
};
export type BranchesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchesSelect<ExtArgs> | null;
    omit?: Prisma.BranchesOmit<ExtArgs> | null;
    include?: Prisma.BranchesInclude<ExtArgs> | null;
};
