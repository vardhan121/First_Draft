import json


def generate_filter(prompt):

    prompt = prompt.lower()


    if "glass" in prompt:

        return {
            "effect":"glass",
            "opacity":0.5,
            "reflection":0.8,
            "color":"blue",
            "particles":"bubbles"
        }




    elif "fire" in prompt:

        return {
            "effect":"fire",
            "color":"red",
            "particles":"flames",
            "glow":True
        }


    elif "robot" in prompt:

        return {
            "effect":"robot",
            "material":"metal",
            "glow":True
        }

    elif "all" in prompt:

        return {
            "effect":"robot",
            "material":"metal",
            "glow":True
        }


    else:

        return {
            "effect":"default",
            "message":"No matching filter"
        }