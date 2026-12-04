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

@global export class BuildingSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.BuildingSound";
    }
    @lazy static jv_soundInterface: Sound | null = null;
    @lazy static js_soundInterface: bool = false;
    static get soundInterface(): Sound | null {
        if (!BuildingSound.js_soundInterface) {
            BuildingSound.js_soundInterface = true;
            BuildingSound.jv_soundInterface = new BuildingSound().jinit_BuildingSound_0();
        }
        return BuildingSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        BuildingSound.js_soundInterface = true;
        BuildingSound.jv_soundInterface = value;
    }
    

    jinit_BuildingSound_0(): BuildingSound {
        super.jinit_CompositeSound_1("resource:/wav/building.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return BuildingSound.soundInterface;
    }
}

