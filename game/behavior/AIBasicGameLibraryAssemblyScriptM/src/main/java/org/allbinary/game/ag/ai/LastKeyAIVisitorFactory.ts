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

@global export class LastKeyAIVisitorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.ag.ai.LastKeyAIVisitorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LastKeyAIVisitorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); LastKeyAIVisitorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LastKeyAIVisitorFactory.jclinitDone = true;
        LastKeyAIVisitorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LastKeyAIVisitor | null = null;
    static get instance(): LastKeyAIVisitor | null {
        LastKeyAIVisitorFactory.jclinit();
        return LastKeyAIVisitorFactory.jv_instance;
    }
    static set instance(value: LastKeyAIVisitor | null) {
        LastKeyAIVisitorFactory.jclinit();
        LastKeyAIVisitorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        LastKeyAIVisitorFactory.jv_instance = new LastKeyAIVisitor().jinit_LastKeyAIVisitor_0();
    }

    jinit_LastKeyAIVisitorFactory_0(): LastKeyAIVisitorFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): LastKeyAIVisitor | null {
        return LastKeyAIVisitorFactory.instance;
    }
}

