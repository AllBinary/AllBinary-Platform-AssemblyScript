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
// package org.allbinary.logic.system.loader
// import org.allbinary.logic.system.security.AbKeys
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.logic.system.security.licensing.LicensingException

@global export class SecuredNativeLibraryHelperWrapper extends NativeLibraryHelperWrapper {

    jclassName(): string {
        return "org.allbinary.logic.system.loader.SecuredNativeLibraryHelperWrapper";
    }
    securedNativeLibraryInterface: SecuredNativeLibraryInterface | null = null;

    jfields_SecuredNativeLibraryHelperWrapper(): void {
    
    }
    

    jinit_SecuredNativeLibraryHelperWrapper_1(securedNativeLibraryInterface: SecuredNativeLibraryInterface | null): SecuredNativeLibraryHelperWrapper {
        if (JThrowable.pending !== null) return this;
        super.jinit_NativeLibraryHelperWrapper_1(securedNativeLibraryInterface!.getLibraryName());
        this.jfields_SecuredNativeLibraryHelperWrapper(); if (JThrowable.pending !== null) return this;
        this.securedNativeLibraryInterface = securedNativeLibraryInterface;
        return this;
    }
    

    unlock(abeClientInformation: AbeClientInformationInterface | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.securedNativeLibraryInterface!.unlock(jnp<AbKeys | null>(AbKeys.getInstance()).getKey(abeClientInformation, this.securedNativeLibraryInterface!.getName()));
    }
}

