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
// package org.allbinary.game.init

@global export class BasicBuildGameInitializerFactory extends JObject implements GameInitializationInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.init.BasicBuildGameInitializerFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicBuildGameInitializerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicBuildGameInitializerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicBuildGameInitializerFactory.jclinitDone = true;
        BasicBuildGameInitializerFactory.jclinit_NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY: BasicBuildGameInitializerFactory | null = null;
    static get NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY(): BasicBuildGameInitializerFactory | null {
        BasicBuildGameInitializerFactory.jclinit();
        return BasicBuildGameInitializerFactory.jv_NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY;
    }
    static set NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY(value: BasicBuildGameInitializerFactory | null) {
        BasicBuildGameInitializerFactory.jclinit();
        BasicBuildGameInitializerFactory.jv_NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY = value;
    }
    static jclinit_NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY(): void {
        BasicBuildGameInitializerFactory.jv_NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY = new BasicBuildGameInitializerFactory().jinit_BasicBuildGameInitializerFactory_0();
    }

    jinit_BasicBuildGameInitializerFactory_0(): BasicBuildGameInitializerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance(): GameInitializationInterface | null {
        return BaseGameInitialization.NULL_BASE_GAME_INITIALIZATION;
    }
}

