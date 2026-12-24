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
// package org.allbinary.game.ag.ai
// import org.allbinary.ai.ArtificialIntelligenceInterface
// import org.allbinary.game.ai.ArtificialIntelligenceInterfaceFactoryInterface
// import org.allbinary.game.input.GameInput
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.util.ABHashtable

@global export class NullAIFactory extends JObject implements ArtificialIntelligenceInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.ag.ai.NullAIFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullAIFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NullAIFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullAIFactory.jclinitDone = true;
        NullAIFactory.jclinit_NULL_AI(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_AI: NullAI | null = null;
    static get NULL_AI(): NullAI | null {
        NullAIFactory.jclinit();
        return NullAIFactory.jv_NULL_AI;
    }
    static set NULL_AI(value: NullAI | null) {
        NullAIFactory.jclinit();
        NullAIFactory.jv_NULL_AI = value;
    }
    static jclinit_NULL_AI(): void {
        NullAIFactory.jv_NULL_AI = new NullAI().jinit_NullAI_0();
    }

    jinit_NullAIFactory_0(): NullAIFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance3(hashtable: ABHashtable | null, ownerLayerInterface: AllBinaryLayer | null, gameInput: GameInput | null): ArtificialIntelligenceInterface | null {
        return NullAIFactory.NULL_AI;
    }
    

    static getInstance(): ArtificialIntelligenceInterface | null {
        return NullAIFactory.NULL_AI;
    }
}

