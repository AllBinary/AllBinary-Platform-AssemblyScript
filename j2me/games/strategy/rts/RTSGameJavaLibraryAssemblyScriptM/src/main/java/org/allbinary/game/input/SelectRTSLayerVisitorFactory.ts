/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.input
// import org.allbinary.logic.util.visitor.Visitor

@global export class SelectRTSLayerVisitorFactory extends JObject implements SelectRTSLayerVisitorFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.input.SelectRTSLayerVisitorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SelectRTSLayerVisitorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); SelectRTSLayerVisitorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SelectRTSLayerVisitorFactory.jclinitDone = true;
        SelectRTSLayerVisitorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SelectRTSLayerVisitorFactory | null = null;
    static get instance(): SelectRTSLayerVisitorFactory | null {
        SelectRTSLayerVisitorFactory.jclinit();
        return SelectRTSLayerVisitorFactory.jv_instance;
    }
    static set instance(value: SelectRTSLayerVisitorFactory | null) {
        SelectRTSLayerVisitorFactory.jclinit();
        SelectRTSLayerVisitorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        SelectRTSLayerVisitorFactory.jv_instance = new SelectRTSLayerVisitorFactory().jinit_SelectRTSLayerVisitorFactory_0();
    }
    

    static getInstance(): SelectRTSLayerVisitorFactory | null {
        return SelectRTSLayerVisitorFactory.instance;
    }
    

    jinit_SelectRTSLayerVisitorFactory_0(): SelectRTSLayerVisitorFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    create(selectedRTSLayersPlayerGameInput: SelectedRTSLayersPlayerGameInput | null): Visitor | null {
        if (JThrowable.pending !== null) return null;
        return new SelectRTSLayerVisitor().jinit_SelectRTSLayerVisitor_0();
    }
}

