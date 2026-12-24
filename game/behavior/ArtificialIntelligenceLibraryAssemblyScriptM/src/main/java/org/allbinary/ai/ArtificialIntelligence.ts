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
// package org.allbinary.ai
// import org.allbinary.layer.AllBinaryLayerManager

@global export class ArtificialIntelligence extends JObject implements ArtificialIntelligenceInterface {

    jclassName(): string {
        return "org.allbinary.ai.ArtificialIntelligence";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ArtificialIntelligence.jclinitDone) return;
        const jsaved = JThrowable.take(); ArtificialIntelligence.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ArtificialIntelligence.jclinitDone = true;
        ArtificialIntelligence.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    static readonly AI_ID: i32 = 2;
    @lazy static jv_instance: ArtificialIntelligence | null = null;
    static get instance(): ArtificialIntelligence | null {
        ArtificialIntelligence.jclinit();
        return ArtificialIntelligence.jv_instance;
    }
    static set instance(value: ArtificialIntelligence | null) {
        ArtificialIntelligence.jclinit();
        ArtificialIntelligence.jv_instance = value;
    }
    static jclinit_instance(): void {
        ArtificialIntelligence.jv_instance = new ArtificialIntelligence().jinit_ArtificialIntelligence_0();
    }
    

    static getInstance(): ArtificialIntelligence | null {
        return ArtificialIntelligence.instance;
    }
    

    jinit_ArtificialIntelligence_0(): ArtificialIntelligence {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    processAI(layerManager: AllBinaryLayerManager | null): void {
    }
    

    getId(): i32 {
        return 1;
    }
}

