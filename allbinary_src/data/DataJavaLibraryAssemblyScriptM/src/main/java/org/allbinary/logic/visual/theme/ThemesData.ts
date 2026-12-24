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
// package org.allbinary.logic.visual.theme

@global export class ThemesData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.theme.ThemesData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ThemesData.jclinitDone) return;
        const jsaved = JThrowable.take(); ThemesData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ThemesData.jclinitDone = true;
        ThemesData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ThemesData | null = null;
    static get instance(): ThemesData | null {
        ThemesData.jclinit();
        return ThemesData.jv_instance;
    }
    static set instance(value: ThemesData | null) {
        ThemesData.jclinit();
        ThemesData.jv_instance = value;
    }
    static jclinit_instance(): void {
        ThemesData.jv_instance = new ThemesData().jinit_ThemesData_0();
    }
    NAME: string | null = null;

    jfields_ThemesData(): void {
    this.NAME = "THEMES_NAME";
    }
    

    static getInstance(): ThemesData | null {
        return ThemesData.instance;
    }
    

    jinit_ThemesData_0(): ThemesData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ThemesData();
        return this;
    }
}

