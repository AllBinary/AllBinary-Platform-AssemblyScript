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
// package org.allbinary.logic.visual.transform.template.customizer.widgets.logo

@global export class LogoData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.transform.template.customizer.widgets.logo.LogoData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogoData.jclinitDone) return;
        const jsaved = JThrowable.take(); LogoData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogoData.jclinitDone = true;
        LogoData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LogoData | null = null;
    static get instance(): LogoData | null {
        LogoData.jclinit();
        return LogoData.jv_instance;
    }
    static set instance(value: LogoData | null) {
        LogoData.jclinit();
        LogoData.jv_instance = value;
    }
    static jclinit_instance(): void {
        LogoData.jv_instance = new LogoData().jinit_LogoData_0();
    }
    NAME: string | null = null;
    IMAGEPATH: string | null = null;
    IMAGEFILENAME: string | null = null;
    IMAGE: string | null = null;

    jfields_LogoData(): void {
    this.NAME = "LOGO_NAME";
    this.IMAGEPATH = "LOGO_IMAGE_PATH";
    this.IMAGEFILENAME = "LOGO_IMAGE_FILE_NAME";
    this.IMAGE = "LOGO_IMAGE";
    }
    

    static getInstance(): LogoData | null {
        return LogoData.instance;
    }
    

    jinit_LogoData_0(): LogoData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LogoData();
        return this;
    }
}

