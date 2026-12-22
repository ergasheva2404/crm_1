import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CoursesModel = runtime.Types.Result.DefaultSelection<Prisma.$CoursesPayload>;
export type AggregateCourses = {
    _count: CoursesCountAggregateOutputType | null;
    _avg: CoursesAvgAggregateOutputType | null;
    _sum: CoursesSumAggregateOutputType | null;
    _min: CoursesMinAggregateOutputType | null;
    _max: CoursesMaxAggregateOutputType | null;
};
export type CoursesAvgAggregateOutputType = {
    id: number | null;
    branch_id: number | null;
    duration_hours: number | null;
    duration_month: number | null;
    price: runtime.Decimal | null;
};
export type CoursesSumAggregateOutputType = {
    id: number | null;
    branch_id: number | null;
    duration_hours: number | null;
    duration_month: number | null;
    price: runtime.Decimal | null;
};
export type CoursesMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    branch_id: number | null;
    duration_hours: number | null;
    duration_month: number | null;
    price: runtime.Decimal | null;
    description: string | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CoursesMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    branch_id: number | null;
    duration_hours: number | null;
    duration_month: number | null;
    price: runtime.Decimal | null;
    description: string | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CoursesCountAggregateOutputType = {
    id: number;
    name: number;
    branch_id: number;
    duration_hours: number;
    duration_month: number;
    price: number;
    description: number;
    status: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type CoursesAvgAggregateInputType = {
    id?: true;
    branch_id?: true;
    duration_hours?: true;
    duration_month?: true;
    price?: true;
};
export type CoursesSumAggregateInputType = {
    id?: true;
    branch_id?: true;
    duration_hours?: true;
    duration_month?: true;
    price?: true;
};
export type CoursesMinAggregateInputType = {
    id?: true;
    name?: true;
    branch_id?: true;
    duration_hours?: true;
    duration_month?: true;
    price?: true;
    description?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type CoursesMaxAggregateInputType = {
    id?: true;
    name?: true;
    branch_id?: true;
    duration_hours?: true;
    duration_month?: true;
    price?: true;
    description?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type CoursesCountAggregateInputType = {
    id?: true;
    name?: true;
    branch_id?: true;
    duration_hours?: true;
    duration_month?: true;
    price?: true;
    description?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type CoursesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CoursesWhereInput;
    orderBy?: Prisma.CoursesOrderByWithRelationInput | Prisma.CoursesOrderByWithRelationInput[];
    cursor?: Prisma.CoursesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CoursesCountAggregateInputType;
    _avg?: CoursesAvgAggregateInputType;
    _sum?: CoursesSumAggregateInputType;
    _min?: CoursesMinAggregateInputType;
    _max?: CoursesMaxAggregateInputType;
};
export type GetCoursesAggregateType<T extends CoursesAggregateArgs> = {
    [P in keyof T & keyof AggregateCourses]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCourses[P]> : Prisma.GetScalarType<T[P], AggregateCourses[P]>;
};
export type CoursesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CoursesWhereInput;
    orderBy?: Prisma.CoursesOrderByWithAggregationInput | Prisma.CoursesOrderByWithAggregationInput[];
    by: Prisma.CoursesScalarFieldEnum[] | Prisma.CoursesScalarFieldEnum;
    having?: Prisma.CoursesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CoursesCountAggregateInputType | true;
    _avg?: CoursesAvgAggregateInputType;
    _sum?: CoursesSumAggregateInputType;
    _min?: CoursesMinAggregateInputType;
    _max?: CoursesMaxAggregateInputType;
};
export type CoursesGroupByOutputType = {
    id: number;
    name: string;
    branch_id: number;
    duration_hours: number;
    duration_month: number;
    price: runtime.Decimal;
    description: string | null;
    status: $Enums.Status;
    created_at: Date;
    updated_at: Date;
    _count: CoursesCountAggregateOutputType | null;
    _avg: CoursesAvgAggregateOutputType | null;
    _sum: CoursesSumAggregateOutputType | null;
    _min: CoursesMinAggregateOutputType | null;
    _max: CoursesMaxAggregateOutputType | null;
};
export type GetCoursesGroupByPayload<T extends CoursesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CoursesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CoursesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CoursesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CoursesGroupByOutputType[P]>;
}>>;
export type CoursesWhereInput = {
    AND?: Prisma.CoursesWhereInput | Prisma.CoursesWhereInput[];
    OR?: Prisma.CoursesWhereInput[];
    NOT?: Prisma.CoursesWhereInput | Prisma.CoursesWhereInput[];
    id?: Prisma.IntFilter<"Courses"> | number;
    name?: Prisma.StringFilter<"Courses"> | string;
    branch_id?: Prisma.IntFilter<"Courses"> | number;
    duration_hours?: Prisma.IntFilter<"Courses"> | number;
    duration_month?: Prisma.IntFilter<"Courses"> | number;
    price?: Prisma.DecimalFilter<"Courses"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringNullableFilter<"Courses"> | string | null;
    status?: Prisma.EnumStatusFilter<"Courses"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Courses"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Courses"> | Date | string;
    branch?: Prisma.XOR<Prisma.BranchesScalarRelationFilter, Prisma.BranchesWhereInput>;
};
export type CoursesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    duration_hours?: Prisma.SortOrder;
    duration_month?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    branch?: Prisma.BranchesOrderByWithRelationInput;
};
export type CoursesWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name_branch_id?: Prisma.CoursesNameBranch_idCompoundUniqueInput;
    AND?: Prisma.CoursesWhereInput | Prisma.CoursesWhereInput[];
    OR?: Prisma.CoursesWhereInput[];
    NOT?: Prisma.CoursesWhereInput | Prisma.CoursesWhereInput[];
    name?: Prisma.StringFilter<"Courses"> | string;
    branch_id?: Prisma.IntFilter<"Courses"> | number;
    duration_hours?: Prisma.IntFilter<"Courses"> | number;
    duration_month?: Prisma.IntFilter<"Courses"> | number;
    price?: Prisma.DecimalFilter<"Courses"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringNullableFilter<"Courses"> | string | null;
    status?: Prisma.EnumStatusFilter<"Courses"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Courses"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Courses"> | Date | string;
    branch?: Prisma.XOR<Prisma.BranchesScalarRelationFilter, Prisma.BranchesWhereInput>;
}, "id" | "name_branch_id">;
export type CoursesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    duration_hours?: Prisma.SortOrder;
    duration_month?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.CoursesCountOrderByAggregateInput;
    _avg?: Prisma.CoursesAvgOrderByAggregateInput;
    _max?: Prisma.CoursesMaxOrderByAggregateInput;
    _min?: Prisma.CoursesMinOrderByAggregateInput;
    _sum?: Prisma.CoursesSumOrderByAggregateInput;
};
export type CoursesScalarWhereWithAggregatesInput = {
    AND?: Prisma.CoursesScalarWhereWithAggregatesInput | Prisma.CoursesScalarWhereWithAggregatesInput[];
    OR?: Prisma.CoursesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CoursesScalarWhereWithAggregatesInput | Prisma.CoursesScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Courses"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Courses"> | string;
    branch_id?: Prisma.IntWithAggregatesFilter<"Courses"> | number;
    duration_hours?: Prisma.IntWithAggregatesFilter<"Courses"> | number;
    duration_month?: Prisma.IntWithAggregatesFilter<"Courses"> | number;
    price?: Prisma.DecimalWithAggregatesFilter<"Courses"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Courses"> | string | null;
    status?: Prisma.EnumStatusWithAggregatesFilter<"Courses"> | $Enums.Status;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Courses"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"Courses"> | Date | string;
};
export type CoursesCreateInput = {
    name: string;
    duration_hours: number;
    duration_month: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: string | null;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    branch: Prisma.BranchesCreateNestedOneWithoutCoursesInput;
};
export type CoursesUncheckedCreateInput = {
    id?: number;
    name: string;
    branch_id: number;
    duration_hours: number;
    duration_month: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: string | null;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CoursesUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    duration_hours?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_month?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branch?: Prisma.BranchesUpdateOneRequiredWithoutCoursesNestedInput;
};
export type CoursesUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    branch_id?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_hours?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_month?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CoursesCreateManyInput = {
    id?: number;
    name: string;
    branch_id: number;
    duration_hours: number;
    duration_month: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: string | null;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CoursesUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    duration_hours?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_month?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CoursesUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    branch_id?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_hours?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_month?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CoursesListRelationFilter = {
    every?: Prisma.CoursesWhereInput;
    some?: Prisma.CoursesWhereInput;
    none?: Prisma.CoursesWhereInput;
};
export type CoursesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CoursesNameBranch_idCompoundUniqueInput = {
    name: string;
    branch_id: number;
};
export type CoursesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    duration_hours?: Prisma.SortOrder;
    duration_month?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CoursesAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    duration_hours?: Prisma.SortOrder;
    duration_month?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type CoursesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    duration_hours?: Prisma.SortOrder;
    duration_month?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CoursesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    duration_hours?: Prisma.SortOrder;
    duration_month?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CoursesSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    branch_id?: Prisma.SortOrder;
    duration_hours?: Prisma.SortOrder;
    duration_month?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type CoursesCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.CoursesCreateWithoutBranchInput, Prisma.CoursesUncheckedCreateWithoutBranchInput> | Prisma.CoursesCreateWithoutBranchInput[] | Prisma.CoursesUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.CoursesCreateOrConnectWithoutBranchInput | Prisma.CoursesCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.CoursesCreateManyBranchInputEnvelope;
    connect?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
};
export type CoursesUncheckedCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.CoursesCreateWithoutBranchInput, Prisma.CoursesUncheckedCreateWithoutBranchInput> | Prisma.CoursesCreateWithoutBranchInput[] | Prisma.CoursesUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.CoursesCreateOrConnectWithoutBranchInput | Prisma.CoursesCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.CoursesCreateManyBranchInputEnvelope;
    connect?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
};
export type CoursesUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.CoursesCreateWithoutBranchInput, Prisma.CoursesUncheckedCreateWithoutBranchInput> | Prisma.CoursesCreateWithoutBranchInput[] | Prisma.CoursesUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.CoursesCreateOrConnectWithoutBranchInput | Prisma.CoursesCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.CoursesUpsertWithWhereUniqueWithoutBranchInput | Prisma.CoursesUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.CoursesCreateManyBranchInputEnvelope;
    set?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    disconnect?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    delete?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    connect?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    update?: Prisma.CoursesUpdateWithWhereUniqueWithoutBranchInput | Prisma.CoursesUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.CoursesUpdateManyWithWhereWithoutBranchInput | Prisma.CoursesUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.CoursesScalarWhereInput | Prisma.CoursesScalarWhereInput[];
};
export type CoursesUncheckedUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.CoursesCreateWithoutBranchInput, Prisma.CoursesUncheckedCreateWithoutBranchInput> | Prisma.CoursesCreateWithoutBranchInput[] | Prisma.CoursesUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.CoursesCreateOrConnectWithoutBranchInput | Prisma.CoursesCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.CoursesUpsertWithWhereUniqueWithoutBranchInput | Prisma.CoursesUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.CoursesCreateManyBranchInputEnvelope;
    set?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    disconnect?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    delete?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    connect?: Prisma.CoursesWhereUniqueInput | Prisma.CoursesWhereUniqueInput[];
    update?: Prisma.CoursesUpdateWithWhereUniqueWithoutBranchInput | Prisma.CoursesUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.CoursesUpdateManyWithWhereWithoutBranchInput | Prisma.CoursesUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.CoursesScalarWhereInput | Prisma.CoursesScalarWhereInput[];
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type CoursesCreateWithoutBranchInput = {
    name: string;
    duration_hours: number;
    duration_month: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: string | null;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CoursesUncheckedCreateWithoutBranchInput = {
    id?: number;
    name: string;
    duration_hours: number;
    duration_month: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: string | null;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CoursesCreateOrConnectWithoutBranchInput = {
    where: Prisma.CoursesWhereUniqueInput;
    create: Prisma.XOR<Prisma.CoursesCreateWithoutBranchInput, Prisma.CoursesUncheckedCreateWithoutBranchInput>;
};
export type CoursesCreateManyBranchInputEnvelope = {
    data: Prisma.CoursesCreateManyBranchInput | Prisma.CoursesCreateManyBranchInput[];
    skipDuplicates?: boolean;
};
export type CoursesUpsertWithWhereUniqueWithoutBranchInput = {
    where: Prisma.CoursesWhereUniqueInput;
    update: Prisma.XOR<Prisma.CoursesUpdateWithoutBranchInput, Prisma.CoursesUncheckedUpdateWithoutBranchInput>;
    create: Prisma.XOR<Prisma.CoursesCreateWithoutBranchInput, Prisma.CoursesUncheckedCreateWithoutBranchInput>;
};
export type CoursesUpdateWithWhereUniqueWithoutBranchInput = {
    where: Prisma.CoursesWhereUniqueInput;
    data: Prisma.XOR<Prisma.CoursesUpdateWithoutBranchInput, Prisma.CoursesUncheckedUpdateWithoutBranchInput>;
};
export type CoursesUpdateManyWithWhereWithoutBranchInput = {
    where: Prisma.CoursesScalarWhereInput;
    data: Prisma.XOR<Prisma.CoursesUpdateManyMutationInput, Prisma.CoursesUncheckedUpdateManyWithoutBranchInput>;
};
export type CoursesScalarWhereInput = {
    AND?: Prisma.CoursesScalarWhereInput | Prisma.CoursesScalarWhereInput[];
    OR?: Prisma.CoursesScalarWhereInput[];
    NOT?: Prisma.CoursesScalarWhereInput | Prisma.CoursesScalarWhereInput[];
    id?: Prisma.IntFilter<"Courses"> | number;
    name?: Prisma.StringFilter<"Courses"> | string;
    branch_id?: Prisma.IntFilter<"Courses"> | number;
    duration_hours?: Prisma.IntFilter<"Courses"> | number;
    duration_month?: Prisma.IntFilter<"Courses"> | number;
    price?: Prisma.DecimalFilter<"Courses"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringNullableFilter<"Courses"> | string | null;
    status?: Prisma.EnumStatusFilter<"Courses"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Courses"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Courses"> | Date | string;
};
export type CoursesCreateManyBranchInput = {
    id?: number;
    name: string;
    duration_hours: number;
    duration_month: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: string | null;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CoursesUpdateWithoutBranchInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    duration_hours?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_month?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CoursesUncheckedUpdateWithoutBranchInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    duration_hours?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_month?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CoursesUncheckedUpdateManyWithoutBranchInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    duration_hours?: Prisma.IntFieldUpdateOperationsInput | number;
    duration_month?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CoursesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    branch_id?: boolean;
    duration_hours?: boolean;
    duration_month?: boolean;
    price?: boolean;
    description?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    branch?: boolean | Prisma.BranchesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["courses"]>;
export type CoursesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    branch_id?: boolean;
    duration_hours?: boolean;
    duration_month?: boolean;
    price?: boolean;
    description?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    branch?: boolean | Prisma.BranchesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["courses"]>;
export type CoursesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    branch_id?: boolean;
    duration_hours?: boolean;
    duration_month?: boolean;
    price?: boolean;
    description?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    branch?: boolean | Prisma.BranchesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["courses"]>;
export type CoursesSelectScalar = {
    id?: boolean;
    name?: boolean;
    branch_id?: boolean;
    duration_hours?: boolean;
    duration_month?: boolean;
    price?: boolean;
    description?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type CoursesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "branch_id" | "duration_hours" | "duration_month" | "price" | "description" | "status" | "created_at" | "updated_at", ExtArgs["result"]["courses"]>;
export type CoursesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.BranchesDefaultArgs<ExtArgs>;
};
export type CoursesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.BranchesDefaultArgs<ExtArgs>;
};
export type CoursesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    branch?: boolean | Prisma.BranchesDefaultArgs<ExtArgs>;
};
export type $CoursesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Courses";
    objects: {
        branch: Prisma.$BranchesPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        branch_id: number;
        duration_hours: number;
        duration_month: number;
        price: runtime.Decimal;
        description: string | null;
        status: $Enums.Status;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["courses"]>;
    composites: {};
};
export type CoursesGetPayload<S extends boolean | null | undefined | CoursesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CoursesPayload, S>;
export type CoursesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CoursesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CoursesCountAggregateInputType | true;
};
export interface CoursesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Courses'];
        meta: {
            name: 'Courses';
        };
    };
    findUnique<T extends CoursesFindUniqueArgs>(args: Prisma.SelectSubset<T, CoursesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CoursesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CoursesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CoursesFindFirstArgs>(args?: Prisma.SelectSubset<T, CoursesFindFirstArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CoursesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CoursesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CoursesFindManyArgs>(args?: Prisma.SelectSubset<T, CoursesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CoursesCreateArgs>(args: Prisma.SelectSubset<T, CoursesCreateArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CoursesCreateManyArgs>(args?: Prisma.SelectSubset<T, CoursesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CoursesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CoursesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CoursesDeleteArgs>(args: Prisma.SelectSubset<T, CoursesDeleteArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CoursesUpdateArgs>(args: Prisma.SelectSubset<T, CoursesUpdateArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CoursesDeleteManyArgs>(args?: Prisma.SelectSubset<T, CoursesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CoursesUpdateManyArgs>(args: Prisma.SelectSubset<T, CoursesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CoursesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CoursesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CoursesUpsertArgs>(args: Prisma.SelectSubset<T, CoursesUpsertArgs<ExtArgs>>): Prisma.Prisma__CoursesClient<runtime.Types.Result.GetResult<Prisma.$CoursesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CoursesCountArgs>(args?: Prisma.Subset<T, CoursesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CoursesCountAggregateOutputType> : number>;
    aggregate<T extends CoursesAggregateArgs>(args: Prisma.Subset<T, CoursesAggregateArgs>): Prisma.PrismaPromise<GetCoursesAggregateType<T>>;
    groupBy<T extends CoursesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CoursesGroupByArgs['orderBy'];
    } : {
        orderBy?: CoursesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CoursesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCoursesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CoursesFieldRefs;
}
export interface Prisma__CoursesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    branch<T extends Prisma.BranchesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BranchesDefaultArgs<ExtArgs>>): Prisma.Prisma__BranchesClient<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CoursesFieldRefs {
    readonly id: Prisma.FieldRef<"Courses", 'Int'>;
    readonly name: Prisma.FieldRef<"Courses", 'String'>;
    readonly branch_id: Prisma.FieldRef<"Courses", 'Int'>;
    readonly duration_hours: Prisma.FieldRef<"Courses", 'Int'>;
    readonly duration_month: Prisma.FieldRef<"Courses", 'Int'>;
    readonly price: Prisma.FieldRef<"Courses", 'Decimal'>;
    readonly description: Prisma.FieldRef<"Courses", 'String'>;
    readonly status: Prisma.FieldRef<"Courses", 'Status'>;
    readonly created_at: Prisma.FieldRef<"Courses", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"Courses", 'DateTime'>;
}
export type CoursesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
    where: Prisma.CoursesWhereUniqueInput;
};
export type CoursesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
    where: Prisma.CoursesWhereUniqueInput;
};
export type CoursesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CoursesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CoursesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CoursesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CoursesCreateInput, Prisma.CoursesUncheckedCreateInput>;
};
export type CoursesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CoursesCreateManyInput | Prisma.CoursesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CoursesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    data: Prisma.CoursesCreateManyInput | Prisma.CoursesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CoursesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CoursesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CoursesUpdateInput, Prisma.CoursesUncheckedUpdateInput>;
    where: Prisma.CoursesWhereUniqueInput;
};
export type CoursesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CoursesUpdateManyMutationInput, Prisma.CoursesUncheckedUpdateManyInput>;
    where?: Prisma.CoursesWhereInput;
    limit?: number;
};
export type CoursesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CoursesUpdateManyMutationInput, Prisma.CoursesUncheckedUpdateManyInput>;
    where?: Prisma.CoursesWhereInput;
    limit?: number;
    include?: Prisma.CoursesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CoursesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
    where: Prisma.CoursesWhereUniqueInput;
    create: Prisma.XOR<Prisma.CoursesCreateInput, Prisma.CoursesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CoursesUpdateInput, Prisma.CoursesUncheckedUpdateInput>;
};
export type CoursesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
    where: Prisma.CoursesWhereUniqueInput;
};
export type CoursesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CoursesWhereInput;
    limit?: number;
};
export type CoursesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CoursesSelect<ExtArgs> | null;
    omit?: Prisma.CoursesOmit<ExtArgs> | null;
    include?: Prisma.CoursesInclude<ExtArgs> | null;
};
