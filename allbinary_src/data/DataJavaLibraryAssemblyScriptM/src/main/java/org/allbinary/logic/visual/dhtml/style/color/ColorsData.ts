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
// package org.allbinary.logic.visual.dhtml.style.color

@global export class ColorsData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.style.color.ColorsData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ColorsData.jclinitDone) return;
        const jsaved = JThrowable.take(); ColorsData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ColorsData.jclinitDone = true;
        ColorsData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ColorsData | null = null;
    static get instance(): ColorsData | null {
        ColorsData.jclinit();
        return ColorsData.jv_instance;
    }
    static set instance(value: ColorsData | null) {
        ColorsData.jclinit();
        ColorsData.jv_instance = value;
    }
    static jclinit_instance(): void {
        ColorsData.jv_instance = new ColorsData().jinit_ColorsData_0();
    }
    NAME: string | null = null;

    jfields_ColorsData(): void {
    this.NAME = "COLORS_NAME";
    }
    

    static getInstance(): ColorsData | null {
        return ColorsData.instance;
    }
    

    jinit_ColorsData_0(): ColorsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ColorsData();
        return this;
    }
}

