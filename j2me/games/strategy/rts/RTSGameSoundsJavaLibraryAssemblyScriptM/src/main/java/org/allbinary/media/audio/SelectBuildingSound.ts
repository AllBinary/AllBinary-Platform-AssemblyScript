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
    @lazy static jv_soundInterface: Sound | null = null;
    @lazy static js_soundInterface: bool = false;
    static get soundInterface(): Sound | null {
        if (!SelectBuildingSound.js_soundInterface) {
            SelectBuildingSound.js_soundInterface = true;
            SelectBuildingSound.jv_soundInterface = new SelectBuildingSound().jinit_SelectBuildingSound_0();
        }
        return SelectBuildingSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        SelectBuildingSound.js_soundInterface = true;
        SelectBuildingSound.jv_soundInterface = value;
    }
    

    jinit_SelectBuildingSound_0(): SelectBuildingSound {
        super.jinit_CompositeSound_1("resource:/wav/select_building.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return SelectBuildingSound.soundInterface;
    }
}

