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
// package org.allbinary.business.user.commerce.money.tax.components

@global export class TaxData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.user.commerce.money.tax.components.TaxData";
    }
    @lazy static readonly NAME: string | null = "TAX_NAME";
    @lazy static readonly RATE: string | null = "TAX_RATE";
    

    jinit_TaxData_0(): TaxData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

