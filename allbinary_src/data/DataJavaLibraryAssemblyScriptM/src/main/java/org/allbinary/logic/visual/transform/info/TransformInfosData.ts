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
// package org.allbinary.logic.visual.transform.info

@global export class TransformInfosData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.transform.info.TransformInfosData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TransformInfosData.jclinitDone) return;
        const jsaved = JThrowable.take(); TransformInfosData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TransformInfosData.jclinitDone = true;
        TransformInfosData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TransformInfosData | null = null;
    static get instance(): TransformInfosData | null {
        TransformInfosData.jclinit();
        return TransformInfosData.jv_instance;
    }
    static set instance(value: TransformInfosData | null) {
        TransformInfosData.jclinit();
        TransformInfosData.jv_instance = value;
    }
    static jclinit_instance(): void {
        TransformInfosData.jv_instance = new TransformInfosData().jinit_TransformInfosData_0();
    }
    NAME: string | null = null;
    GROUP: string | null = null;
    ALL: string | null = null;
    PREVIEW: string | null = null;
    SMALL_PREVIEW: string | null = null;

    jfields_TransformInfosData(): void {
    this.NAME = "TRANSFORM_INFOS_NAME";
    this.GROUP = "TRANSFORM_INFOS_GROUP";
    this.ALL = "TRANSFORM_INFOS_ALL";
    this.PREVIEW = "TRANSFORM_INFOS_PREVIEW";
    this.SMALL_PREVIEW = "TRANSFORM_INFOS_SMALL_PREVIEW";
    }
    

    jinit_TransformInfosData_0(): TransformInfosData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TransformInfosData();
        return this;
    }
    

    static getInstance(): TransformInfosData | null {
        return TransformInfosData.instance;
    }
}

