/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.game.Sprite
// import org.allbinary.logic.communication.log.LogUtil

@global export class SpriteFactory extends JObject implements SpriteFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.SpriteFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SpriteFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); SpriteFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SpriteFactory.jclinitDone = true;
        SpriteFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SpriteFactory | null = null;
    static get instance(): SpriteFactory | null {
        SpriteFactory.jclinit();
        return SpriteFactory.jv_instance;
    }
    static set instance(value: SpriteFactory | null) {
        SpriteFactory.jclinit();
        SpriteFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        SpriteFactory.jv_instance = new SpriteFactory().jinit_SpriteFactory_0();
    }
    logUtil: LogUtil | null = null;

    jfields_SpriteFactory(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_SpriteFactory_0(): SpriteFactory {
        super.jinit_JObject_0();
        this.jfields_SpriteFactory();
        return this;
    }
    

    static getInstance(): SpriteFactory | null {
        return SpriteFactory.instance;
    }
    

    createSprite(image: Image | null, frameWidth: i32, frameHeight: i32): Sprite | null {
        if (JThrowable.pending !== null) return null;
        return new Sprite().jinit_Sprite_3(image, frameWidth, frameHeight);
    }
}

