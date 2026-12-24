/*
 * 
 * To change this license header, choose License Headers in Project Properties. 
 * To change this template file, choose Tools | Templates 
 * and open the template in the editor.  
 */
// Generated Code Do Not Modify
// package org.allbinary.input.motion.button

@global export class TouchButtonResource extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonResource";
    }
    RESOURCE: string | null = null;
    HINT: string | null = null;

    jfields_TouchButtonResource(): void {
    
    
    }
    

    jinit_TouchButtonResource_2(resource: string | null, hint: string | null): TouchButtonResource {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TouchButtonResource();
        this.RESOURCE = resource;
        this.HINT = hint;
        return this;
    }
}

