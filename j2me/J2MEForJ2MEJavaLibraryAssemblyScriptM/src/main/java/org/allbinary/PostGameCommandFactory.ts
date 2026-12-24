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
// package org.allbinary
// import org.allbinary.game.configuration.feature.MultiPlayerGameFeatureFactory
// import org.allbinary.graphics.displayable.MyCanvas

@global export class PostGameCommandFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.PostGameCommandFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PostGameCommandFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PostGameCommandFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PostGameCommandFactory.jclinitDone = true;
        PostGameCommandFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PostGameCommandFactory | null = null;
    static get instance(): PostGameCommandFactory | null {
        PostGameCommandFactory.jclinit();
        return PostGameCommandFactory.jv_instance;
    }
    static set instance(value: PostGameCommandFactory | null) {
        PostGameCommandFactory.jclinit();
        PostGameCommandFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        PostGameCommandFactory.jv_instance = new PostGameCommandFactory().jinit_PostGameCommandFactory_0();
    }

    jinit_PostGameCommandFactory_0(): PostGameCommandFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PostGameCommandFactory | null {
        return PostGameCommandFactory.instance;
    }
    

    addCommands(canvas: MyCanvas | null): void {
        if (JThrowable.pending !== null) return;
        jnp<MultiPlayerGameFeatureFactory | null>(MultiPlayerGameFeatureFactory.getInstance()).addCommands(canvas); if (JThrowable.pending !== null) return;
    }
}

