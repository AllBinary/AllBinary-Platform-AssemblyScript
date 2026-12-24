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
// package org.allbinary.logic.visual.transform.template.customizer.widgets.title

@global export class TitleData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.transform.template.customizer.widgets.title.TitleData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TitleData.jclinitDone) return;
        const jsaved = JThrowable.take(); TitleData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TitleData.jclinitDone = true;
        TitleData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TitleData | null = null;
    static get instance(): TitleData | null {
        TitleData.jclinit();
        return TitleData.jv_instance;
    }
    static set instance(value: TitleData | null) {
        TitleData.jclinit();
        TitleData.jv_instance = value;
    }
    static jclinit_instance(): void {
        TitleData.jv_instance = new TitleData().jinit_TitleData_0();
    }
    NAME: string | null = null;
    TEXT: string | null = null;
    VIEWNAMEKEY: string | null = null;
    MAXLEN: i32 = 0;

    jfields_TitleData(): void {
    this.NAME = "TITLE_NAME";
    this.TEXT = "TITLE_TEXT";
    this.VIEWNAMEKEY = "Title";
    this.MAXLEN = 255;
    }
    

    static getInstance(): TitleData | null {
        return TitleData.instance;
    }
    

    jinit_TitleData_0(): TitleData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TitleData();
        return this;
    }
}

