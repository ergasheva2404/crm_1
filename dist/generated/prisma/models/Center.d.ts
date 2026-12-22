import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CenterModel = runtime.Types.Result.DefaultSelection<Prisma.$CenterPayload>;
export type AggregateCenter = {
    _count: CenterCountAggregateOutputType | null;
    _avg: CenterAvgAggregateOutputType | null;
    _sum: CenterSumAggregateOutputType | null;
    _min: CenterMinAggregateOutputType | null;
    _max: CenterMaxAggregateOutputType | null;
};
export type CenterAvgAggregateOutputType = {
    id: number | null;
};
export type CenterSumAggregateOutputType = {
    id: number | null;
};
export type CenterMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CenterMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    status: $Enums.Status | null;
    created_at: Date | null;
    updated_at: Date | null;
};
export type CenterCountAggregateOutputType = {
    id: number;
    name: number;
    status: number;
    created_at: number;
    updated_at: number;
    _all: number;
};
export type CenterAvgAggregateInputType = {
    id?: true;
};
export type CenterSumAggregateInputType = {
    id?: true;
};
export type CenterMinAggregateInputType = {
    id?: true;
    name?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type CenterMaxAggregateInputType = {
    id?: true;
    name?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
};
export type CenterCountAggregateInputType = {
    id?: true;
    name?: true;
    status?: true;
    created_at?: true;
    updated_at?: true;
    _all?: true;
};
export type CenterAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CenterWhereInput;
    orderBy?: Prisma.CenterOrderByWithRelationInput | Prisma.CenterOrderByWithRelationInput[];
    cursor?: Prisma.CenterWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CenterCountAggregateInputType;
    _avg?: CenterAvgAggregateInputType;
    _sum?: CenterSumAggregateInputType;
    _min?: CenterMinAggregateInputType;
    _max?: CenterMaxAggregateInputType;
};
export type GetCenterAggregateType<T extends CenterAggregateArgs> = {
    [P in keyof T & keyof AggregateCenter]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCenter[P]> : Prisma.GetScalarType<T[P], AggregateCenter[P]>;
};
export type CenterGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CenterWhereInput;
    orderBy?: Prisma.CenterOrderByWithAggregationInput | Prisma.CenterOrderByWithAggregationInput[];
    by: Prisma.CenterScalarFieldEnum[] | Prisma.CenterScalarFieldEnum;
    having?: Prisma.CenterScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CenterCountAggregateInputType | true;
    _avg?: CenterAvgAggregateInputType;
    _sum?: CenterSumAggregateInputType;
    _min?: CenterMinAggregateInputType;
    _max?: CenterMaxAggregateInputType;
};
export type CenterGroupByOutputType = {
    id: number;
    name: string;
    status: $Enums.Status;
    created_at: Date;
    updated_at: Date;
    _count: CenterCountAggregateOutputType | null;
    _avg: CenterAvgAggregateOutputType | null;
    _sum: CenterSumAggregateOutputType | null;
    _min: CenterMinAggregateOutputType | null;
    _max: CenterMaxAggregateOutputType | null;
};
export type GetCenterGroupByPayload<T extends CenterGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CenterGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CenterGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CenterGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CenterGroupByOutputType[P]>;
}>>;
export type CenterWhereInput = {
    AND?: Prisma.CenterWhereInput | Prisma.CenterWhereInput[];
    OR?: Prisma.CenterWhereInput[];
    NOT?: Prisma.CenterWhereInput | Prisma.CenterWhereInput[];
    id?: Prisma.IntFilter<"Center"> | number;
    name?: Prisma.StringFilter<"Center"> | string;
    status?: Prisma.EnumStatusFilter<"Center"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Center"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Center"> | Date | string;
    creators?: Prisma.CreatorListRelationFilter;
    branches?: Prisma.BranchesListRelationFilter;
};
export type CenterOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    creators?: Prisma.CreatorOrderByRelationAggregateInput;
    branches?: Prisma.BranchesOrderByRelationAggregateInput;
};
export type CenterWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.CenterWhereInput | Prisma.CenterWhereInput[];
    OR?: Prisma.CenterWhereInput[];
    NOT?: Prisma.CenterWhereInput | Prisma.CenterWhereInput[];
    name?: Prisma.StringFilter<"Center"> | string;
    status?: Prisma.EnumStatusFilter<"Center"> | $Enums.Status;
    created_at?: Prisma.DateTimeFilter<"Center"> | Date | string;
    updated_at?: Prisma.DateTimeFilter<"Center"> | Date | string;
    creators?: Prisma.CreatorListRelationFilter;
    branches?: Prisma.BranchesListRelationFilter;
}, "id">;
export type CenterOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.CenterCountOrderByAggregateInput;
    _avg?: Prisma.CenterAvgOrderByAggregateInput;
    _max?: Prisma.CenterMaxOrderByAggregateInput;
    _min?: Prisma.CenterMinOrderByAggregateInput;
    _sum?: Prisma.CenterSumOrderByAggregateInput;
};
export type CenterScalarWhereWithAggregatesInput = {
    AND?: Prisma.CenterScalarWhereWithAggregatesInput | Prisma.CenterScalarWhereWithAggregatesInput[];
    OR?: Prisma.CenterScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CenterScalarWhereWithAggregatesInput | Prisma.CenterScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Center"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Center"> | string;
    status?: Prisma.EnumStatusWithAggregatesFilter<"Center"> | $Enums.Status;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Center"> | Date | string;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"Center"> | Date | string;
};
export type CenterCreateInput = {
    name: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    creators?: Prisma.CreatorCreateNestedManyWithoutCenterInput;
    branches?: Prisma.BranchesCreateNestedManyWithoutCenterInput;
};
export type CenterUncheckedCreateInput = {
    id?: number;
    name: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    creators?: Prisma.CreatorUncheckedCreateNestedManyWithoutCenterInput;
    branches?: Prisma.BranchesUncheckedCreateNestedManyWithoutCenterInput;
};
export type CenterUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creators?: Prisma.CreatorUpdateManyWithoutCenterNestedInput;
    branches?: Prisma.BranchesUpdateManyWithoutCenterNestedInput;
};
export type CenterUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creators?: Prisma.CreatorUncheckedUpdateManyWithoutCenterNestedInput;
    branches?: Prisma.BranchesUncheckedUpdateManyWithoutCenterNestedInput;
};
export type CenterCreateManyInput = {
    id?: number;
    name: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
};
export type CenterUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CenterUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CenterCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CenterAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CenterMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CenterMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type CenterSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CenterScalarRelationFilter = {
    is?: Prisma.CenterWhereInput;
    isNot?: Prisma.CenterWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type EnumStatusFieldUpdateOperationsInput = {
    set?: $Enums.Status;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type CenterCreateNestedOneWithoutCreatorsInput = {
    create?: Prisma.XOR<Prisma.CenterCreateWithoutCreatorsInput, Prisma.CenterUncheckedCreateWithoutCreatorsInput>;
    connectOrCreate?: Prisma.CenterCreateOrConnectWithoutCreatorsInput;
    connect?: Prisma.CenterWhereUniqueInput;
};
export type CenterUpdateOneRequiredWithoutCreatorsNestedInput = {
    create?: Prisma.XOR<Prisma.CenterCreateWithoutCreatorsInput, Prisma.CenterUncheckedCreateWithoutCreatorsInput>;
    connectOrCreate?: Prisma.CenterCreateOrConnectWithoutCreatorsInput;
    upsert?: Prisma.CenterUpsertWithoutCreatorsInput;
    connect?: Prisma.CenterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CenterUpdateToOneWithWhereWithoutCreatorsInput, Prisma.CenterUpdateWithoutCreatorsInput>, Prisma.CenterUncheckedUpdateWithoutCreatorsInput>;
};
export type CenterCreateNestedOneWithoutBranchesInput = {
    create?: Prisma.XOR<Prisma.CenterCreateWithoutBranchesInput, Prisma.CenterUncheckedCreateWithoutBranchesInput>;
    connectOrCreate?: Prisma.CenterCreateOrConnectWithoutBranchesInput;
    connect?: Prisma.CenterWhereUniqueInput;
};
export type CenterUpdateOneRequiredWithoutBranchesNestedInput = {
    create?: Prisma.XOR<Prisma.CenterCreateWithoutBranchesInput, Prisma.CenterUncheckedCreateWithoutBranchesInput>;
    connectOrCreate?: Prisma.CenterCreateOrConnectWithoutBranchesInput;
    upsert?: Prisma.CenterUpsertWithoutBranchesInput;
    connect?: Prisma.CenterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CenterUpdateToOneWithWhereWithoutBranchesInput, Prisma.CenterUpdateWithoutBranchesInput>, Prisma.CenterUncheckedUpdateWithoutBranchesInput>;
};
export type CenterCreateWithoutCreatorsInput = {
    name: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    branches?: Prisma.BranchesCreateNestedManyWithoutCenterInput;
};
export type CenterUncheckedCreateWithoutCreatorsInput = {
    id?: number;
    name: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    branches?: Prisma.BranchesUncheckedCreateNestedManyWithoutCenterInput;
};
export type CenterCreateOrConnectWithoutCreatorsInput = {
    where: Prisma.CenterWhereUniqueInput;
    create: Prisma.XOR<Prisma.CenterCreateWithoutCreatorsInput, Prisma.CenterUncheckedCreateWithoutCreatorsInput>;
};
export type CenterUpsertWithoutCreatorsInput = {
    update: Prisma.XOR<Prisma.CenterUpdateWithoutCreatorsInput, Prisma.CenterUncheckedUpdateWithoutCreatorsInput>;
    create: Prisma.XOR<Prisma.CenterCreateWithoutCreatorsInput, Prisma.CenterUncheckedCreateWithoutCreatorsInput>;
    where?: Prisma.CenterWhereInput;
};
export type CenterUpdateToOneWithWhereWithoutCreatorsInput = {
    where?: Prisma.CenterWhereInput;
    data: Prisma.XOR<Prisma.CenterUpdateWithoutCreatorsInput, Prisma.CenterUncheckedUpdateWithoutCreatorsInput>;
};
export type CenterUpdateWithoutCreatorsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branches?: Prisma.BranchesUpdateManyWithoutCenterNestedInput;
};
export type CenterUncheckedUpdateWithoutCreatorsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branches?: Prisma.BranchesUncheckedUpdateManyWithoutCenterNestedInput;
};
export type CenterCreateWithoutBranchesInput = {
    name: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    creators?: Prisma.CreatorCreateNestedManyWithoutCenterInput;
};
export type CenterUncheckedCreateWithoutBranchesInput = {
    id?: number;
    name: string;
    status?: $Enums.Status;
    created_at?: Date | string;
    updated_at?: Date | string;
    creators?: Prisma.CreatorUncheckedCreateNestedManyWithoutCenterInput;
};
export type CenterCreateOrConnectWithoutBranchesInput = {
    where: Prisma.CenterWhereUniqueInput;
    create: Prisma.XOR<Prisma.CenterCreateWithoutBranchesInput, Prisma.CenterUncheckedCreateWithoutBranchesInput>;
};
export type CenterUpsertWithoutBranchesInput = {
    update: Prisma.XOR<Prisma.CenterUpdateWithoutBranchesInput, Prisma.CenterUncheckedUpdateWithoutBranchesInput>;
    create: Prisma.XOR<Prisma.CenterCreateWithoutBranchesInput, Prisma.CenterUncheckedCreateWithoutBranchesInput>;
    where?: Prisma.CenterWhereInput;
};
export type CenterUpdateToOneWithWhereWithoutBranchesInput = {
    where?: Prisma.CenterWhereInput;
    data: Prisma.XOR<Prisma.CenterUpdateWithoutBranchesInput, Prisma.CenterUncheckedUpdateWithoutBranchesInput>;
};
export type CenterUpdateWithoutBranchesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creators?: Prisma.CreatorUpdateManyWithoutCenterNestedInput;
};
export type CenterUncheckedUpdateWithoutBranchesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creators?: Prisma.CreatorUncheckedUpdateManyWithoutCenterNestedInput;
};
export type CenterCountOutputType = {
    creators: number;
    branches: number;
};
export type CenterCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    creators?: boolean | CenterCountOutputTypeCountCreatorsArgs;
    branches?: boolean | CenterCountOutputTypeCountBranchesArgs;
};
export type CenterCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterCountOutputTypeSelect<ExtArgs> | null;
};
export type CenterCountOutputTypeCountCreatorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CreatorWhereInput;
};
export type CenterCountOutputTypeCountBranchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchesWhereInput;
};
export type CenterSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
    creators?: boolean | Prisma.Center$creatorsArgs<ExtArgs>;
    branches?: boolean | Prisma.Center$branchesArgs<ExtArgs>;
    _count?: boolean | Prisma.CenterCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["center"]>;
export type CenterSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["center"]>;
export type CenterSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
}, ExtArgs["result"]["center"]>;
export type CenterSelectScalar = {
    id?: boolean;
    name?: boolean;
    status?: boolean;
    created_at?: boolean;
    updated_at?: boolean;
};
export type CenterOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "status" | "created_at" | "updated_at", ExtArgs["result"]["center"]>;
export type CenterInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    creators?: boolean | Prisma.Center$creatorsArgs<ExtArgs>;
    branches?: boolean | Prisma.Center$branchesArgs<ExtArgs>;
    _count?: boolean | Prisma.CenterCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CenterIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type CenterIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $CenterPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Center";
    objects: {
        creators: Prisma.$CreatorPayload<ExtArgs>[];
        branches: Prisma.$BranchesPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        status: $Enums.Status;
        created_at: Date;
        updated_at: Date;
    }, ExtArgs["result"]["center"]>;
    composites: {};
};
export type CenterGetPayload<S extends boolean | null | undefined | CenterDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CenterPayload, S>;
export type CenterCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CenterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CenterCountAggregateInputType | true;
};
export interface CenterDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Center'];
        meta: {
            name: 'Center';
        };
    };
    findUnique<T extends CenterFindUniqueArgs>(args: Prisma.SelectSubset<T, CenterFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CenterFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CenterFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CenterFindFirstArgs>(args?: Prisma.SelectSubset<T, CenterFindFirstArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CenterFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CenterFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CenterFindManyArgs>(args?: Prisma.SelectSubset<T, CenterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CenterCreateArgs>(args: Prisma.SelectSubset<T, CenterCreateArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CenterCreateManyArgs>(args?: Prisma.SelectSubset<T, CenterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CenterCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CenterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CenterDeleteArgs>(args: Prisma.SelectSubset<T, CenterDeleteArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CenterUpdateArgs>(args: Prisma.SelectSubset<T, CenterUpdateArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CenterDeleteManyArgs>(args?: Prisma.SelectSubset<T, CenterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CenterUpdateManyArgs>(args: Prisma.SelectSubset<T, CenterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CenterUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CenterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CenterUpsertArgs>(args: Prisma.SelectSubset<T, CenterUpsertArgs<ExtArgs>>): Prisma.Prisma__CenterClient<runtime.Types.Result.GetResult<Prisma.$CenterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CenterCountArgs>(args?: Prisma.Subset<T, CenterCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CenterCountAggregateOutputType> : number>;
    aggregate<T extends CenterAggregateArgs>(args: Prisma.Subset<T, CenterAggregateArgs>): Prisma.PrismaPromise<GetCenterAggregateType<T>>;
    groupBy<T extends CenterGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CenterGroupByArgs['orderBy'];
    } : {
        orderBy?: CenterGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CenterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCenterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CenterFieldRefs;
}
export interface Prisma__CenterClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    creators<T extends Prisma.Center$creatorsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Center$creatorsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreatorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    branches<T extends Prisma.Center$branchesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Center$branchesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CenterFieldRefs {
    readonly id: Prisma.FieldRef<"Center", 'Int'>;
    readonly name: Prisma.FieldRef<"Center", 'String'>;
    readonly status: Prisma.FieldRef<"Center", 'Status'>;
    readonly created_at: Prisma.FieldRef<"Center", 'DateTime'>;
    readonly updated_at: Prisma.FieldRef<"Center", 'DateTime'>;
}
export type CenterFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    where: Prisma.CenterWhereUniqueInput;
};
export type CenterFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    where: Prisma.CenterWhereUniqueInput;
};
export type CenterFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    where?: Prisma.CenterWhereInput;
    orderBy?: Prisma.CenterOrderByWithRelationInput | Prisma.CenterOrderByWithRelationInput[];
    cursor?: Prisma.CenterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CenterScalarFieldEnum | Prisma.CenterScalarFieldEnum[];
};
export type CenterFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    where?: Prisma.CenterWhereInput;
    orderBy?: Prisma.CenterOrderByWithRelationInput | Prisma.CenterOrderByWithRelationInput[];
    cursor?: Prisma.CenterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CenterScalarFieldEnum | Prisma.CenterScalarFieldEnum[];
};
export type CenterFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    where?: Prisma.CenterWhereInput;
    orderBy?: Prisma.CenterOrderByWithRelationInput | Prisma.CenterOrderByWithRelationInput[];
    cursor?: Prisma.CenterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CenterScalarFieldEnum | Prisma.CenterScalarFieldEnum[];
};
export type CenterCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CenterCreateInput, Prisma.CenterUncheckedCreateInput>;
};
export type CenterCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CenterCreateManyInput | Prisma.CenterCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CenterCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    data: Prisma.CenterCreateManyInput | Prisma.CenterCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CenterUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CenterUpdateInput, Prisma.CenterUncheckedUpdateInput>;
    where: Prisma.CenterWhereUniqueInput;
};
export type CenterUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CenterUpdateManyMutationInput, Prisma.CenterUncheckedUpdateManyInput>;
    where?: Prisma.CenterWhereInput;
    limit?: number;
};
export type CenterUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CenterUpdateManyMutationInput, Prisma.CenterUncheckedUpdateManyInput>;
    where?: Prisma.CenterWhereInput;
    limit?: number;
};
export type CenterUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    where: Prisma.CenterWhereUniqueInput;
    create: Prisma.XOR<Prisma.CenterCreateInput, Prisma.CenterUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CenterUpdateInput, Prisma.CenterUncheckedUpdateInput>;
};
export type CenterDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
    where: Prisma.CenterWhereUniqueInput;
};
export type CenterDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CenterWhereInput;
    limit?: number;
};
export type Center$creatorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Center$branchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CenterDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CenterSelect<ExtArgs> | null;
    omit?: Prisma.CenterOmit<ExtArgs> | null;
    include?: Prisma.CenterInclude<ExtArgs> | null;
};
