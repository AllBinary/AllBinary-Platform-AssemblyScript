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

@global export class WorkSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.WorkSound";
    }
    @lazy static jv_soundInterface: Sound | null = null;
    @lazy static js_soundInterface: bool = false;
    static get soundInterface(): Sound | null {
        if (!WorkSound.js_soundInterface) {
            WorkSound.js_soundInterface = true;
            WorkSound.jv_soundInterface = new WorkSound().jinit_WorkSound_0();
        }
        return WorkSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        WorkSound.js_soundInterface = true;
        WorkSound.jv_soundInterface = value;
    }
    

    jinit_WorkSound_0(): WorkSound {
        super.jinit_CompositeSound_1("resource:/wav/work.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return WorkSound.soundInterface;
    }
}

