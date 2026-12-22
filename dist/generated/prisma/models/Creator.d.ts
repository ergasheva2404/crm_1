import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CreatorModel = runtime.Types.Result.DefaultSelection<Prisma.$CreatorPayload>;
export type AggregateCreator = {
    _count: CreatorCountAggregateOutputType | null;
    _avg: CreatorAvgAggregateOutputType | null;
    _sum: CreatorSumAggregateOutputType | null;
    _min: CreatorMinAggregateOutputType | null;
    _max: CreatorMaxAggregateOutputType | null;
};
export type CreatorAvgAggregateOutputType = {
    id: number | null;
    center_id: number | null;
};
export type CreatorSumAggregateOutputType = {
    id: number | null;
    center_id: number | null;
};
export type CreatorMinAggregateOutputType = {
    id: number | null;
    fullname: string | null;
    phone: string | null;
    email: string | null;
    password: string | null;
    center_id: number | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CreatorMaxAggregateOutputType = {
    id: number | null;
    fullname: string | null;
    phone: string | null;
    email: string | null;
    password: string | null;
    center_id: number | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CreatorCountAggregateOutputType = {
    id: number;
    fullname: number;
    phone: number;
    email: number;
    password: number;
    center_id: number;
    status: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type CreatorAvgAggregateInputType = {
    id?: true;
    center_id?: true;
};
export type CreatorSumAggregateInputType = {
    id?: true;
    center_id?: true;
};
export type CreatorMinAggregateInputType = {
    id?: true;
    fullname?: true;
    phone?: true;
    email?: true;
    password?: true;
    center_id?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type CreatorMaxAggregateInputType = {
    id?: true;
    fullname?: true;
    phone?: true;
    email?: true;
    password?: true;
    center_id?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type CreatorCountAggregateInputType = {
    id?: true;
    fullname?: true;
    phone?: true;
    email?: true;
    password?: true;
    center_id?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type CreatorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CreatorWhereInput;
    orderBy?: Prisma.CreatorOrderByWithRelationInput | Prisma.CreatorOrderByWithRelationInput[];
    cursor?: Prisma.CreatorWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CreatorCountAggregateInputType;
    _avg?: CreatorAvgAggregateInputType;
    _sum?: CreatorSumAggregateInputType;
    _min?: CreatorMinAggregateInputType;
    _max?: CreatorMaxAggregateInputType;
};
export type GetCreatorAggregateType<T extends CreatorAggregateArgs> = {
    [P in keyof T & keyof AggregateCreator]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCreator[P]> : Prisma.GetScalarType<T[P], AggregateCreator[P]>;
};
export type CreatorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CreatorWhereInput;
    orderBy?: Prisma.CreatorOrderByWithAggregationInput | Prisma.CreatorOrderByWithAggregationInput[];
    by: Prisma.CreatorScalarFieldEnum[] | Prisma.CreatorScalarFieldEnum;
    having?: Prisma.CreatorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CreatorCountAggregateInputType | true;
    _avg?: CreatorAvgAggregateInputType;
    _sum?: CreatorSumAggregateInputType;
    _min?: CreatorMinAggregateInputType;
    _max?: CreatorMaxAggregateInputType;
};
export type CreatorGroupByOutputType = {
    id: number;
    fullname: string;
    phone: string;
    email: string;
    password: string;
    center_id: number;
    status: $Enums.Status;
    created_at: Date;
    updated_at: Date;
    _count: CreatorCountAggregateOutputType | null;
    _avg: CreatorAvgAggregateOutputType | null;
    _sum: CreatorSumAggregateOutputType | null;
    _min: CreatorMinAggregateOutputType | null;
    _max: CreatorMaxAggregateOutputType | null;
};
export type GetCreatorGroupByPayload<T extends CreatorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CreatorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CreatorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CreatorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CreatorGroupByOutputType[P]>;
}>>;
export type CreatorWhereInput = {
    AND?: Prisma.CreatorWhereInput | Prisma.CreatorWhereInput[];
    OR?: Prisma.CreatorWhereInput[];
    NOT?: Prisma.CreatorWhereInput | Prisma.CreatorWhereInput[];
    id?: Prisma.IntFilter<"Creator"> | number;
    fullname?: Prisma.StringFilter<"Creator"> | string;
    phone?: Prisma.StringFilter<"Creator"> | string;
    email?: Prisma.StringFilter<"Creator"> | string;
    password?: Prisma.StringFilter<"Creator"> | string;
    center_id?: Prisma.IntFilter<"Creator"> | number;
    status?: Prisma.EnumStatusFilter<"Creator"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Creator"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Creator"> | Date | string;
    center?: Prisma.XOR<Prisma.CenterScalarRelationFilter, Prisma.CenterWhereInput>;
};
export type CreatorOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    fullname?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    center?: Prisma.CenterOrderByWithRelationInput;
};
export type CreatorWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    phone?: string;
    email?: string;
    AND?: Prisma.CreatorWhereInput | Prisma.CreatorWhereInput[];
    OR?: Prisma.CreatorWhereInput[];
    NOT?: Prisma.CreatorWhereInput | Prisma.CreatorWhereInput[];
    fullname?: Prisma.StringFilter<"Creator"> | string;
    password?: Prisma.StringFilter<"Creator"> | string;
    center_id?: Prisma.IntFilter<"Creator"> | number;
    status?: Prisma.EnumStatusFilter<"Creator"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Creator"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Creator"> | Date | string;
    center?: Prisma.XOR<Prisma.CenterScalarRelationFilter, Prisma.CenterWhereInput>;
}, "id" | "phone" | "email">;
export type CreatorOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    fullname?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.CreatorCountOrderByAggregateInput;
    _avg?: Prisma.CreatorAvgOrderByAggregateInput;
    _max?: Prisma.CreatorMaxOrderByAggregateInput;
    _min?: Prisma.CreatorMinOrderByAggregateInput;
    _sum?: Prisma.CreatorSumOrderByAggregateInput;
};
export type CreatorScalarWhereWithAggregatesInput = {
    AND?: Prisma.CreatorScalarWhereWithAggregatesInput | Prisma.CreatorScalarWhereWithAggregatesInput[];
    OR?: Prisma.CreatorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CreatorScalarWhereWithAggregatesInput | Prisma.CreatorScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Creator"> | number;
    fullname?: Prisma.StringWithAggregatesFilter<"Creator"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"Creator"> | string;
    email?: Prisma.StringWithAggregatesFilter<"Creator"> | string;
    password?: Prisma.StringWithAggregatesFilter<"Creator"> | string;
    center_id?: Prisma.IntWithAggregatesFilter<"Creator"> | number;
    status?: Prisma.EnumStatusWithAggregatesFilter<"Creator"> | $Enums.Status;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Creator"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"Creator"> | Date | string;
};
export type CreatorCreateInput = {
    fullname: string;
    phone: string;
    email: string;
    password: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    center: Prisma.CenterCreateNestedOneWithoutCreatorsInput;
};
export type CreatorUncheckedCreateInput = {
    id?: number;
    fullname: string;
    phone: string;
    email: string;
    password: string;
    center_id: number;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CreatorUpdateInput = {
    fullname?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    center?: Prisma.CenterUpdateOneRequiredWithoutCreatorsNestedInput;
};
export type CreatorUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fullname?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    center_id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreatorCreateManyInput = {
    id?: number;
    fullname: string;
    phone: string;
    email: string;
    password: string;
    center_id: number;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CreatorUpdateManyMutationInput = {
    fullname?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreatorUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fullname?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    center_id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreatorListRelationFilter = {
    every?: Prisma.CreatorWhereInput;
    some?: Prisma.CreatorWhereInput;
    none?: Prisma.CreatorWhereInput;
};
export type CreatorOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CreatorCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fullname?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CreatorAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
};
export type CreatorMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fullname?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CreatorMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fullname?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CreatorSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    center_id?: Prisma.SortOrder;
};
export type CreatorCreateNestedManyWithoutCenterInput = {
    create?: Prisma.XOR<Prisma.CreatorCreateWithoutCenterInput, Prisma.CreatorUncheckedCreateWithoutCenterInput> | Prisma.CreatorCreateWithoutCenterInput[] | Prisma.CreatorUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.CreatorCreateOrConnectWithoutCenterInput | Prisma.CreatorCreateOrConnectWithoutCenterInput[];
    createMany?: Prisma.CreatorCreateManyCenterInputEnvelope;
    connect?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
};
export type CreatorUncheckedCreateNestedManyWithoutCenterInput = {
    create?: Prisma.XOR<Prisma.CreatorCreateWithoutCenterInput, Prisma.CreatorUncheckedCreateWithoutCenterInput> | Prisma.CreatorCreateWithoutCenterInput[] | Prisma.CreatorUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.CreatorCreateOrConnectWithoutCenterInput | Prisma.CreatorCreateOrConnectWithoutCenterInput[];
    createMany?: Prisma.CreatorCreateManyCenterInputEnvelope;
    connect?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
};
export type CreatorUpdateManyWithoutCenterNestedInput = {
    create?: Prisma.XOR<Prisma.CreatorCreateWithoutCenterInput, Prisma.CreatorUncheckedCreateWithoutCenterInput> | Prisma.CreatorCreateWithoutCenterInput[] | Prisma.CreatorUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.CreatorCreateOrConnectWithoutCenterInput | Prisma.CreatorCreateOrConnectWithoutCenterInput[];
    upsert?: Prisma.CreatorUpsertWithWhereUniqueWithoutCenterInput | Prisma.CreatorUpsertWithWhereUniqueWithoutCenterInput[];
    createMany?: Prisma.CreatorCreateManyCenterInputEnvelope;
    set?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    disconnect?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    delete?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    connect?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    update?: Prisma.CreatorUpdateWithWhereUniqueWithoutCenterInput | Prisma.CreatorUpdateWithWhereUniqueWithoutCenterInput[];
    updateMany?: Prisma.CreatorUpdateManyWithWhereWithoutCenterInput | Prisma.CreatorUpdateManyWithWhereWithoutCenterInput[];
    deleteMany?: Prisma.CreatorScalarWhereInput | Prisma.CreatorScalarWhereInput[];
};
export type CreatorUncheckedUpdateManyWithoutCenterNestedInput = {
    create?: Prisma.XOR<Prisma.CreatorCreateWithoutCenterInput, Prisma.CreatorUncheckedCreateWithoutCenterInput> | Prisma.CreatorCreateWithoutCenterInput[] | Prisma.CreatorUncheckedCreateWithoutCenterInput[];
    connectOrCreate?: Prisma.CreatorCreateOrConnectWithoutCenterInput | Prisma.CreatorCreateOrConnectWithoutCenterInput[];
    upsert?: Prisma.CreatorUpsertWithWhereUniqueWithoutCenterInput | Prisma.CreatorUpsertWithWhereUniqueWithoutCenterInput[];
    createMany?: Prisma.CreatorCreateManyCenterInputEnvelope;
    set?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    disconnect?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    delete?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    connect?: Prisma.CreatorWhereUniqueInput | Prisma.CreatorWhereUniqueInput[];
    update?: Prisma.CreatorUpdateWithWhereUniqueWithoutCenterInput | Prisma.CreatorUpdateWithWhereUniqueWithoutCenterInput[];
    updateMany?: Prisma.CreatorUpdateManyWithWhereWithoutCenterInput | Prisma.CreatorUpdateManyWithWhereWithoutCenterInput[];
    deleteMany?: Prisma.CreatorScalarWhereInput | Prisma.CreatorScalarWhereInput[];
};
export type CreatorCreateWithoutCenterInput = {
    fullname: string;
    phone: string;
    email: string;
    password: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CreatorUncheckedCreateWithoutCenterInput = {
    id?: number;
    fullname: string;
    phone: string;
    email: string;
    password: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CreatorCreateOrConnectWithoutCenterInput = {
    where: Prisma.CreatorWhereUniqueInput;
    create: Prisma.XOR<Prisma.CreatorCreateWithoutCenterInput, Prisma.CreatorUncheckedCreateWithoutCenterInput>;
};
export type CreatorCreateManyCenterInputEnvelope = {
    data: Prisma.CreatorCreateManyCenterInput | Prisma.CreatorCreateManyCenterInput[];
    skipDuplicates?: boolean;
};
export type CreatorUpsertWithWhereUniqueWithoutCenterInput = {
    where: Prisma.CreatorWhereUniqueInput;
    update: Prisma.XOR<Prisma.CreatorUpdateWithoutCenterInput, Prisma.CreatorUncheckedUpdateWithoutCenterInput>;
    create: Prisma.XOR<Prisma.CreatorCreateWithoutCenterInput, Prisma.CreatorUncheckedCreateWithoutCenterInput>;
};
export type CreatorUpdateWithWhereUniqueWithoutCenterInput = {
    where: Prisma.CreatorWhereUniqueInput;
    data: Prisma.XOR<Prisma.CreatorUpdateWithoutCenterInput, Prisma.CreatorUncheckedUpdateWithoutCenterInput>;
};
export type CreatorUpdateManyWithWhereWithoutCenterInput = {
    where: Prisma.CreatorScalarWhereInput;
    data: Prisma.XOR<Prisma.CreatorUpdateManyMutationInput, Prisma.CreatorUncheckedUpdateManyWithoutCenterInput>;
};
export type CreatorScalarWhereInput = {
    AND?: Prisma.CreatorScalarWhereInput | Prisma.CreatorScalarWhereInput[];
    OR?: Prisma.CreatorScalarWhereInput[];
    NOT?: Prisma.CreatorScalarWhereInput | Prisma.CreatorScalarWhereInput[];
    id?: Prisma.IntFilter<"Creator"> | number;
    fullname?: Prisma.StringFilter<"Creator"> | string;
    phone?: Prisma.StringFilter<"Creator"> | string;
    email?: Prisma.StringFilter<"Creator"> | string;
    password?: Prisma.StringFilter<"Creator"> | string;
    center_id?: Prisma.IntFilter<"Creator"> | number;
    status?: Prisma.EnumStatusFilter<"Creator"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Creator"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Creator"> | Date | string;
};
export type CreatorCreateManyCenterInput = {
    id?: number;
    fullname: string;
    phone: string;
    email: string;
    password: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CreatorUpdateWithoutCenterInput = {
    fullname?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreatorUncheckedUpdateWithoutCenterInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fullname?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreatorUncheckedUpdateManyWithoutCenterInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fullname?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreatorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fullname?: boolean;
    phone?: boolean;
    email?: boolean;
    password?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["creator"]>;
export type CreatorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fullname?: boolean;
    phone?: boolean;
    email?: boolean;
    password?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["creator"]>;
export type CreatorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fullname?: boolean;
    phone?: boolean;
    email?: boolean;
    password?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["creator"]>;
export type CreatorSelectScalar = {
    id?: boolean;
    fullname?: boolean;
    phone?: boolean;
    email?: boolean;
    password?: boolean;
    center_id?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type CreatorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "fullname" | "phone" | "email" | "password" | "center_id" | "status" | "created_at" | "updated_at", ExtArgs["result"]["creator"]>;
export type CreatorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
};
export type CreatorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
};
export type CreatorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    center?: boolean | Prisma.CenterDefaultArgs<ExtArgs>;
};
export type $CreatorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Creator";
    objects: {
        center: Prisma.$CenterPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        fullname: string;
        phone: string;
        email: string;
        password: string;
        center_id: number;
        status: $Enums.Status;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["creator"]>;
    composites: {};
};
export type CreatorGetPayload<S extends boolean | null | undefined | CreatorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CreatorPayload, S>;
export type CreatorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CreatorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CreatorCountAggregateInputType | true;
};
export interface CreatorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Creator'];
        meta: {
            name: 'Creator';
        };
    };
    findUnique<T extends CreatorFindUniqueArgs>(args: Prisma.SelectSubset<T, CreatorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CreatorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CreatorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CreatorFindFirstArgs>(args?: Prisma.SelectSubset<T, CreatorFindFirstArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CreatorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CreatorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CreatorFindManyArgs>(args?: Prisma.SelectSubset<T, CreatorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CreatorCreateArgs>(args: Prisma.SelectSubset<T, CreatorCreateArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CreatorCreateManyArgs>(args?: Prisma.SelectSubset<T, CreatorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CreatorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CreatorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CreatorDeleteArgs>(args: Prisma.SelectSubset<T, CreatorDeleteArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CreatorUpdateArgs>(args: Prisma.SelectSubset<T, CreatorUpdateArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CreatorDeleteManyArgs>(args?: Prisma.SelectSubset<T, CreatorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CreatorUpdateManyArgs>(args: Prisma.SelectSubset<T, CreatorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CreatorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CreatorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CreatorUpsertArgs>(args: Prisma.SelectSubset<T, CreatorUpsertArgs<ExtArgs>>): Prisma.Prisma__CreatorClient<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CreatorCountArgs>(args?: Prisma.Subset<T, CreatorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CreatorCountAggregateOutputType> : number>;
    aggregate<T extends CreatorAggregateArgs>(args: Prisma.Subset<T, CreatorAggregateArgs>): Prisma.PrismaPromise<GetCreatorAggregateType<T>>;
    groupBy<T extends CreatorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CreatorGroupByArgs['orderBy'];
    } : {
        orderBy?: CreatorGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CreatorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCreatorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CreatorFieldRefs;
}
export interface Prisma__CreatorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    center<T extends Prisma.CenterDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CenterDefaultArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CreatorFieldRefs {
    readonly id: Prisma.FieldRef<"Creator", 'Int'>;
    readonly fullname: Prisma.FieldRef<"Creator", 'String'>;
    readonly phone: Prisma.FieldRef<"Creator", 'String'>;
    readonly email: Prisma.FieldRef<"Creator", 'String'>;
    readonly password: Prisma.FieldRef<"Creator", 'String'>;
    readonly center_id: Prisma.FieldRef<"Creator", 'Int'>;
    readonly status: Prisma.FieldRef<"Creator", 'Status'>;
    readonly created_at: Prisma.FieldRef<"Creator", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"Creator", 'DateTime'>;
}
export type CreatorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    where: Prisma.CreatorWhereUniqueInput;
};
export type CreatorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    where: Prisma.CreatorWhereUniqueInput;
};
export type CreatorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    where?: Prisma.CreatorWhereInput;
    orderBy?: Prisma.CreatorOrderByWithRelationInput | Prisma.CreatorOrderByWithRelationInput[];
    cursor?: Prisma.CreatorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CreatorScalarFieldEnum | Prisma.CreatorScalarFieldEnum[];
};
export type CreatorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    where?: Prisma.CreatorWhereInput;
    orderBy?: Prisma.CreatorOrderByWithRelationInput | Prisma.CreatorOrderByWithRelationInput[];
    cursor?: Prisma.CreatorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CreatorScalarFieldEnum | Prisma.CreatorScalarFieldEnum[];
};
export type CreatorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    where?: Prisma.CreatorWhereInput;
    orderBy?: Prisma.CreatorOrderByWithRelationInput | Prisma.CreatorOrderByWithRelationInput[];
    cursor?: Prisma.CreatorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CreatorScalarFieldEnum | Prisma.CreatorScalarFieldEnum[];
};
export type CreatorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CreatorCreateInput, Prisma.CreatorUncheckedCreateInput>;
};
export type CreatorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CreatorCreateManyInput | Prisma.CreatorCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CreatorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    data: Prisma.CreatorCreateManyInput | Prisma.CreatorCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CreatorIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CreatorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CreatorUpdateInput, Prisma.CreatorUncheckedUpdateInput>;
    where: Prisma.CreatorWhereUniqueInput;
};
export type CreatorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CreatorUpdateManyMutationInput, Prisma.CreatorUncheckedUpdateManyInput>;
    where?: Prisma.CreatorWhereInput;
    limit?: number;
};
export type CreatorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CreatorUpdateManyMutationInput, Prisma.CreatorUncheckedUpdateManyInput>;
    where?: Prisma.CreatorWhereInput;
    limit?: number;
    include?: Prisma.CreatorIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CreatorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    where: Prisma.CreatorWhereUniqueInput;
    create: Prisma.XOR<Prisma.CreatorCreateInput, Prisma.CreatorUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CreatorUpdateInput, Prisma.CreatorUncheckedUpdateInput>;
};
export type CreatorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
    where: Prisma.CreatorWhereUniqueInput;
};
export type CreatorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CreatorWhereInput;
    limit?: number;
};
export type CreatorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CreatorSelect<ExtArgs> | null;
    omit?: Prisma.CreatorOmit<ExtArgs> | null;
    include?: Prisma.CreatorInclude<ExtArgs> | null;
};
