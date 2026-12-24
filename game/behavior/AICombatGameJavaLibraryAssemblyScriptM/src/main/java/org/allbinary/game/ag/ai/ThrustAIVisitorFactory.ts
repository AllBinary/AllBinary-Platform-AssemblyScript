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

@global export class ThrustAIVisitorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.ag.ai.ThrustAIVisitorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ThrustAIVisitorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ThrustAIVisitorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ThrustAIVisitorFactory.jclinitDone = true;
        ThrustAIVisitorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ThrustAIVisitor | null = null;
    static get instance(): ThrustAIVisitor | null {
        ThrustAIVisitorFactory.jclinit();
        return ThrustAIVisitorFactory.jv_instance;
    }
    static set instance(value: ThrustAIVisitor | null) {
        ThrustAIVisitorFactory.jclinit();
        ThrustAIVisitorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ThrustAIVisitorFactory.jv_instance = new ThrustAIVisitor().jinit_ThrustAIVisitor_0();
    }

    jinit_ThrustAIVisitorFactory_0(): ThrustAIVisitorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ThrustAIVisitor | null {
        return ThrustAIVisitorFactory.instance;
    }
}

