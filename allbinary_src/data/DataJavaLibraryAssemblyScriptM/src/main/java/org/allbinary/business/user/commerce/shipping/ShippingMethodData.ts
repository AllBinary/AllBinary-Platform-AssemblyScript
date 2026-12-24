/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.business.user.commerce.shipping

@global export class ShippingMethodData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.user.commerce.shipping.ShippingMethodData";
    }
    @lazy static readonly DESCRIPTION: string | null = "SHIPPINGMETHOD_DESCRIPTION";
    @lazy static readonly DEFAULT: string | null = "SHIPPINGMETHOD_DEFAULT";
    @lazy static readonly NAME: string | null = "SHIPPINGMETHOD_NAME";
    @lazy static readonly GROUP: string | null = "SHIPPINGMETHOD_GROUP";
    @lazy static readonly COST: string | null = "SHIPPINGMETHOD_COST";
    

    jinit_ShippingMethodData_0(): ShippingMethodData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

