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
// package org.allbinary.logic.visual.transform.info.objectConfig
// import org.allbinary.logic.io.file.CommonDataFileStrings

@global export class TransformInfoObjectConfigData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.transform.info.objectConfig.TransformInfoObjectConfigData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TransformInfoObjectConfigData.jclinitDone) return;
        const jsaved = JThrowable.take(); TransformInfoObjectConfigData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TransformInfoObjectConfigData.jclinitDone = true;
        TransformInfoObjectConfigData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TransformInfoObjectConfigData | null = null;
    static get instance(): TransformInfoObjectConfigData | null {
        TransformInfoObjectConfigData.jclinit();
        return TransformInfoObjectConfigData.jv_instance;
    }
    static set instance(value: TransformInfoObjectConfigData | null) {
        TransformInfoObjectConfigData.jclinit();
        TransformInfoObjectConfigData.jv_instance = value;
    }
    static jclinit_instance(): void {
        TransformInfoObjectConfigData.jv_instance = new TransformInfoObjectConfigData().jinit_TransformInfoObjectConfigData_0();
    }
    NAME: string | null = null;
    VARKEY: string | null = null;
    UNCRYPTED_EXTENSION: string | null = null;
    ENCRYPTED_EXTENSION: string | null = null;

    jfields_TransformInfoObjectConfigData(): void {
    this.NAME = "OBJECTCONFIG_NAME";
    this.VARKEY = "$";
    this.UNCRYPTED_EXTENSION = jnp<CommonDataFileStrings | null>(CommonDataFileStrings.getInstance()).UNCRYPTED_EXTENSION;
    this.ENCRYPTED_EXTENSION = jnp<CommonDataFileStrings | null>(CommonDataFileStrings.getInstance()).ENCRYPTED_EXTENSION;
    }
    

    static getInstance(): TransformInfoObjectConfigData | null {
        return TransformInfoObjectConfigData.instance;
    }
    

    jinit_TransformInfoObjectConfigData_0(): TransformInfoObjectConfigData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TransformInfoObjectConfigData();
        return this;
    }
}

