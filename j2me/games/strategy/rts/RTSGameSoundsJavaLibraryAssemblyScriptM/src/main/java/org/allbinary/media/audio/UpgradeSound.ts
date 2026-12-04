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

@global export class UpgradeSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.UpgradeSound";
    }
    @lazy static jv_soundInterface: Sound | null = null;
    @lazy static js_soundInterface: bool = false;
    static get soundInterface(): Sound | null {
        if (!UpgradeSound.js_soundInterface) {
            UpgradeSound.js_soundInterface = true;
            UpgradeSound.jv_soundInterface = new UpgradeSound().jinit_UpgradeSound_0();
        }
        return UpgradeSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        UpgradeSound.js_soundInterface = true;
        UpgradeSound.jv_soundInterface = value;
    }
    

    jinit_UpgradeSound_0(): UpgradeSound {
        super.jinit_CompositeSound_1("resource:/wav/upgrade.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return UpgradeSound.soundInterface;
    }
}

