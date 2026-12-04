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

@global export class AttackSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.AttackSound";
    }
    @lazy static jv_soundInterface: Sound | null = null;
    @lazy static js_soundInterface: bool = false;
    static get soundInterface(): Sound | null {
        if (!AttackSound.js_soundInterface) {
            AttackSound.js_soundInterface = true;
            AttackSound.jv_soundInterface = new AttackSound().jinit_AttackSound_0();
        }
        return AttackSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        AttackSound.js_soundInterface = true;
        AttackSound.jv_soundInterface = value;
    }
    

    jinit_AttackSound_0(): AttackSound {
        super.jinit_CompositeSound_1("resource:/wav/attack.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return AttackSound.soundInterface;
    }
}

