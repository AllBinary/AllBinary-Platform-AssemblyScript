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
// package org.allbinary.logic.visual.transform.template

@global export class XslData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.transform.template.XslData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (XslData.jclinitDone) return;
        const jsaved = JThrowable.take(); XslData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        XslData.jclinitDone = true;
        XslData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: XslData | null = null;
    static get instance(): XslData | null {
        XslData.jclinit();
        return XslData.jv_instance;
    }
    static set instance(value: XslData | null) {
        XslData.jclinit();
        XslData.jv_instance = value;
    }
    static jclinit_instance(): void {
        XslData.jv_instance = new XslData().jinit_XslData_0();
    }
    NAME: string | null = null;
    ROOT_IMPORT_URI: string | null = null;

    jfields_XslData(): void {
    this.NAME = "XSL_NAME";
    this.ROOT_IMPORT_URI = "ROOT_IMPORT_URI";
    }
    

    static getInstance(): XslData | null {
        return XslData.instance;
    }
    

    jinit_XslData_0(): XslData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_XslData();
        return this;
    }
}

