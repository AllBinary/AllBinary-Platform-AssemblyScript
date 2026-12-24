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
// package org.allbinary.business.user.modules.configuration
// import org.allbinary.logic.io.file.CommonDataFileStrings

@global export class UserConfigurationData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.user.modules.configuration.UserConfigurationData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UserConfigurationData.jclinitDone) return;
        const jsaved = JThrowable.take(); UserConfigurationData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UserConfigurationData.jclinitDone = true;
        UserConfigurationData.jclinit_UNCRYPTED_EXTENSION(); if (JThrowable.pending !== null) return;
        UserConfigurationData.jclinit_ENCRYPTED_EXTENSION(); if (JThrowable.pending !== null) return;
    }
    @lazy static readonly NAME: string | null = "USER_CONFIGURATION_NAME";
    @lazy static jv_UNCRYPTED_EXTENSION: string | null = null;
    static get UNCRYPTED_EXTENSION(): string | null {
        UserConfigurationData.jclinit();
        return UserConfigurationData.jv_UNCRYPTED_EXTENSION;
    }
    static set UNCRYPTED_EXTENSION(value: string | null) {
        UserConfigurationData.jclinit();
        UserConfigurationData.jv_UNCRYPTED_EXTENSION = value;
    }
    static jclinit_UNCRYPTED_EXTENSION(): void {
        UserConfigurationData.jv_UNCRYPTED_EXTENSION = jnp<CommonDataFileStrings | null>(CommonDataFileStrings.getInstance()).UNCRYPTED_EXTENSION;
    }
    @lazy static jv_ENCRYPTED_EXTENSION: string | null = null;
    static get ENCRYPTED_EXTENSION(): string | null {
        UserConfigurationData.jclinit();
        return UserConfigurationData.jv_ENCRYPTED_EXTENSION;
    }
    static set ENCRYPTED_EXTENSION(value: string | null) {
        UserConfigurationData.jclinit();
        UserConfigurationData.jv_ENCRYPTED_EXTENSION = value;
    }
    static jclinit_ENCRYPTED_EXTENSION(): void {
        UserConfigurationData.jv_ENCRYPTED_EXTENSION = jnp<CommonDataFileStrings | null>(CommonDataFileStrings.getInstance()).ENCRYPTED_EXTENSION;
    }
    

    jinit_UserConfigurationData_0(): UserConfigurationData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

