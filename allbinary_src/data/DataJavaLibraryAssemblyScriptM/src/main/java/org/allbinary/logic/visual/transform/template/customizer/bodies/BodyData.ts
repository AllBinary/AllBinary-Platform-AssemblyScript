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
// package org.allbinary.logic.visual.transform.template.customizer.bodies

@global export class BodyData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.transform.template.customizer.bodies.BodyData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BodyData.jclinitDone) return;
        const jsaved = JThrowable.take(); BodyData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BodyData.jclinitDone = true;
        BodyData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BodyData | null = null;
    static get instance(): BodyData | null {
        BodyData.jclinit();
        return BodyData.jv_instance;
    }
    static set instance(value: BodyData | null) {
        BodyData.jclinit();
        BodyData.jv_instance = value;
    }
    static jclinit_instance(): void {
        BodyData.jv_instance = new BodyData().jinit_BodyData_0();
    }
    NAME: string | null = null;
    VIEWNAMEKEY: string | null = null;
    MIN: i32 = 0;

    jfields_BodyData(): void {
    this.NAME = "BODY_NAME";
    this.VIEWNAMEKEY = "Body";
    this.MIN = 0;
    }
    

    jinit_BodyData_0(): BodyData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BodyData();
        return this;
    }
    

    static getInstance(): BodyData | null {
        return BodyData.instance;
    }
}

