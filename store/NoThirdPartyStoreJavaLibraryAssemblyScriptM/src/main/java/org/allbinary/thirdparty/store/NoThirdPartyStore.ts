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
// package org.allbinary.thirdparty.store
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface

@global export class NoThirdPartyStore extends ThirdPartyStore {

    jclassName(): string {
        return "org.allbinary.thirdparty.store.NoThirdPartyStore";
    }
    

    jinit_NoThirdPartyStore_0(): NoThirdPartyStore {
        if (JThrowable.pending !== null) return this;
        super.jinit_ThirdPartyStore_1(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    authorize(clientInformationInterface: AbeClientInformationInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.setAuthorized(true); if (JThrowable.pending !== null) return;
    }
}

