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
// package org.allbinary.logic.visual.transform.info.viewObject

@global export class TransformInfoObjectData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.transform.info.viewObject.TransformInfoObjectData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TransformInfoObjectData.jclinitDone) return;
        const jsaved = JThrowable.take(); TransformInfoObjectData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TransformInfoObjectData.jclinitDone = true;
        TransformInfoObjectData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TransformInfoObjectData | null = null;
    static get instance(): TransformInfoObjectData | null {
        TransformInfoObjectData.jclinit();
        return TransformInfoObjectData.jv_instance;
    }
    static set instance(value: TransformInfoObjectData | null) {
        TransformInfoObjectData.jclinit();
        TransformInfoObjectData.jv_instance = value;
    }
    static jclinit_instance(): void {
        TransformInfoObjectData.jv_instance = new TransformInfoObjectData().jinit_TransformInfoObjectData_0();
    }
    UNCRYPTED_EXTENSION: string | null = null;
    ENCRYPTED_EXTENSION: string | null = null;

    jfields_TransformInfoObjectData(): void {
    this.UNCRYPTED_EXTENSION = "class";
    this.ENCRYPTED_EXTENSION = "abw";
    }
    

    static getInstance(): TransformInfoObjectData | null {
        return TransformInfoObjectData.instance;
    }
    

    jinit_TransformInfoObjectData_0(): TransformInfoObjectData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TransformInfoObjectData();
        return this;
    }
}

