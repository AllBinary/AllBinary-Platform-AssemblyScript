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
// package org.allbinary.canvas
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory

@global export class GameGlobalsFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.canvas.GameGlobalsFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameGlobalsFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameGlobalsFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameGlobalsFactory.jclinitDone = true;
        GameGlobalsFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameGlobalsFactory | null = null;
    static get instance(): GameGlobalsFactory | null {
        GameGlobalsFactory.jclinit();
        return GameGlobalsFactory.jv_instance;
    }
    static set instance(value: GameGlobalsFactory | null) {
        GameGlobalsFactory.jclinit();
        GameGlobalsFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameGlobalsFactory.jv_instance = new GameGlobalsFactory().jinit_GameGlobalsFactory_0();
    }
    newCanvas: bool = false;
    newDisplaybleTime: i64 = 0;
    point: GPoint | null = null;

    jfields_GameGlobalsFactory(): void {
    this.newCanvas = true;
    this.newDisplaybleTime = (<i64>(JInteger.MIN_VALUE));
    this.point = jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO;
    }

    jinit_GameGlobalsFactory_0(): GameGlobalsFactory {
        super.jinit_JObject_0();
        this.jfields_GameGlobalsFactory();
        return this;
    }
    

    static getInstance(): GameGlobalsFactory | null {
        return GameGlobalsFactory.instance;
    }
}

