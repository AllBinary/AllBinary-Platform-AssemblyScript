/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot  
 */
// Generated Code Do Not Modify
// package org.allbinary.media.audio
// import org.allbinary.media.audio.CompositeSound
// import org.allbinary.media.audio.Sound

@global export class SelectBuildingSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.SelectBuildingSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SelectBuildingSound.jclinitDone) return;
        const jsaved = JThrowable.take(); SelectBuildingSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SelectBuildingSound.jclinitDone = true;
        SelectBuildingSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        SelectBuildingSound.jclinit();
        return SelectBuildingSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        SelectBuildingSound.jclinit();
        SelectBuildingSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        SelectBuildingSound.jv_soundInterface = new SelectBuildingSound().jinit_SelectBuildingSound_0();
    }
    

    jinit_SelectBuildingSound_0(): SelectBuildingSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/select_building.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return SelectBuildingSound.soundInterface;
    }
}

