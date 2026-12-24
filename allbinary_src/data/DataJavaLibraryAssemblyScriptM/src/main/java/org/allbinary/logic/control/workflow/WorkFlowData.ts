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
// package org.allbinary.logic.control.workflow

@global export class WorkFlowData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.control.workflow.WorkFlowData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WorkFlowData.jclinitDone) return;
        const jsaved = JThrowable.take(); WorkFlowData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WorkFlowData.jclinitDone = true;
        WorkFlowData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: WorkFlowData | null = null;
    static get instance(): WorkFlowData | null {
        WorkFlowData.jclinit();
        return WorkFlowData.jv_instance;
    }
    static set instance(value: WorkFlowData | null) {
        WorkFlowData.jclinit();
        WorkFlowData.jv_instance = value;
    }
    static jclinit_instance(): void {
        WorkFlowData.jv_instance = new WorkFlowData().jinit_WorkFlowData_0();
    }
    WORKFLOWS: string | null = null;
    WORKFLOW: string | null = null;
    NAME: string | null = null;
    DATA: string | null = null;

    jfields_WorkFlowData(): void {
    this.WORKFLOWS = "WORKFLOWS";
    this.WORKFLOW = "WORKFLOW";
    this.NAME = "WORKFLOW_NAME";
    this.DATA = "WORKFLOW_DATA";
    }
    

    static getInstance(): WorkFlowData | null {
        return WorkFlowData.instance;
    }
    

    jinit_WorkFlowData_0(): WorkFlowData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_WorkFlowData();
        return this;
    }
}

