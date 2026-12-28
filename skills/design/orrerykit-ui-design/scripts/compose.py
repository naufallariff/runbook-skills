"""Produce two reproducible art directions. Match a visitor task to independent motion studies."""
import argparse
import json
import random
import re
from pathlib import Path

# Each entry has a human motive, an achievable action and a real media search.
STORIES = [
    ("coastal night swim", "A first-time swimmer wants company and a clear meeting point.",
     "shore > group > guide > route > equipment > weather policy > choose a session > meeting plan",
     "blue hour shoreline, group preparation, visible meeting point"),
    ("neighbourhood repair cafe", "A tenant with a broken appliance needs to know what can be brought in.",
     "fault > restored object > technician > eligible items > limits > preparation > choose a slot > checklist",
     "repair bench daylight, hands and tool, before and after pair"),
    ("heritage seed exchange", "A balcony gardener wants a variety that tolerates limited sun.",
     "garden > growing conditions > gardener > varieties > season > match > collection point > seed list",
     "balcony vegetables, seed close-up, hands sorting envelopes"),
    ("quiet museum mornings", "A visitor sensitive to crowds wants to plan a calm visit.",
     "entrance > quiet route > light levels > collection > rest areas > access > choose a time > route card",
     "empty gallery entrance, artwork detail, accessible seating"),
    ("street dance exchange", "A newcomer is unsure whether they can follow the pace.",
     "performance > faces > first move > instructor > levels > schedule > pick a class > practice notes",
     "dancers in motion, shoe contact, rehearsal circle"),
    ("regional food trail", "A traveller wants to find family kitchens within a short walk.",
     "shared table > map > makers > signature dishes > dietary questions > walking time > stops > itinerary",
     "street kitchen wide, hands plating, local street corner"),
    ("river restoration weekend", "A resident wants to see what a morning of volunteering involves.",
     "riverbank > problem > team > activities > physical demands > available times > role choice > kit list",
     "wetland panorama, group planting, close reed detail"),
    ("independent print fair", "A collector has one afternoon to see unfamiliar publishers.",
     "cover wall > floor plan > publishers > details > demonstrations > time conflicts > saved booths > route",
     "printed covers overhead, ink texture, people at a stall"),
    ("wheelchair basketball open day", "An interested player needs to understand equipment and access.",
     "court > player perspective > equipment > venue access > practice > session options > first visit plan",
     "court action wide, wheel and hand detail, entrance approach"),
    ("island ferry field guide", "A family wants to compare crossings and keep a practical backup.",
     "departure > ports > onboard space > route alternatives > luggage > delays > selection > backup plan",
     "harbour morning, passenger deck, boarding ramp"),
    ("after-hours ceramics", "A beginner wants a short creative break after work.",
     "finished piece > hands > studio > lesson steps > time and cost > firing > glaze choice > visit notes",
     "clay hands throwing, workshop wide, glossy glaze detail"),
    ("oral history archive", "A former resident wants to recognise a street and share its story.",
     "street scene > period > resident > transcript > related addresses > rights > save passage > reading list",
     "archival street, contemporary matching angle, annotated city map"),
]
PATHS = [
    "situation > visible outcome > process > person > limits > options > choose > next step",
    "unexpected detail > wider context > evidence > demonstration > questions > comparison > saved decision",
    "visitor need > first useful action > use in context > alternatives > constraints > preview > final action",
    "place > people > problem > real example > guided trial > access > practical next step",
]
# A subject defines the task. Layout, type, surface and timing vary independently.
MODES = {
    "landing": (
        [row[0] for row in STORIES], PATHS[0],
    ),
    "store": (
        ["ceramic tableware", "technical outerwear", "print editions", "modular furniture", "trail equipment"],
        "Browse collection > filter > inspect detail > choose a variant > edit basket > review total",
    ),
    "learning": (
        ["sign painting", "furniture joinery", "observational drawing", "field photography", "type design"],
        "Find a skill > preview one lesson > practise > get feedback > resume at the right step",
    ),
    "dashboard": (
        ["studio bookings", "greenhouse climate", "freight exceptions", "library loans", "rental returns"],
        "Scan exceptions > narrow results > inspect one record > act > confirm or undo",
    ),
    "editorial": (
        ["architecture journal", "botanical field notes", "textile archive", "independent cinema journal"],
        "Orient > scan contents > read > examine evidence > bookmark or continue",
    ),
    "showcase": (
        ["kinetic furniture", "glass sculpture", "festival posters", "costume design", "architectural models"],
        "Meet the work > change viewpoint > inspect material > select a piece > save a collection",
    ),
}

DISPLAY = [
    "overwide rounded lettering with large open counters",
    "high-contrast serif on a narrow staggered measure",
    "condensed grotesque sharing the image silhouette",
    "slab with a second inset stroke",
    "hand-built flared initial and compact sans",
    "proportional pixel capitals with stepped counters",
    "heavy shaded lettering with a displaced print layer",
    "curved display following one physical edge",
]
UTILITY_TYPE = [
    "humanist sans with open counters and tabular figures",
    "compact grotesque rows and wide numeral cut",
    "sturdy serif section titles with plain sans controls",
    "rounded sans labels with medium-weight figures",
]
LAYOUTS = [
    "edge-to-edge stage with one inset reading column",
    "offset poster with a side index and crossing baseline",
    "asymmetric specimen spread with a large central void",
    "stacked horizontal bands with changing widths",
    "full-height object theatre and a low caption rail",
    "folding cover followed by a two-scale editorial grid",
]
TASK_LAYOUTS = [
    "master list and contextual inspector", "timeline with pinned selection",
    "filter column and wide working table", "overview above an expandable ledger",
]
# The action determines which change must remain visible.
GOALS = {
    "compare": ("reveal", "Align the two states. Move only the boundary. Provide a labelled range or toggle."),
    "choose": ("deck", "Move the selected item into a persistent summary. Allow a change without starting over."),
    "explore": ("grid", "Open a detail in place and keep a route back to the same item and position."),
    "understand": ("story", "Keep the cause in view until the result is clear. Offer a direct path to each step."),
    "contact": ("menu", "Bring the selected work or service into an editable enquiry with a real destination."),
    "manage": ("action", "Keep the record in place, confirm the changed value and expose undo."),
}
MEDIA = {
    "photo": ("hero", "Inspect the real subject and available negative space. Test a second crop on mobile."),
    "video": ("film", "Identify a decisive frame in the actual shot and prepare a still from it."),
    "type": ("word", "Test the longest line in two cuts. Keep the headline readable outside the effect."),
    "model": ("field", "Choose a viewpoint that explains depth. Use the real model or an approved still."),
    "interface": ("action", "Use the working surface and a meaningful change in state."),
}


def catalogue(avoid):
    html = Path(__file__).resolve().parents[1] / "templates" / "motion.html"
    excluded = {name.casefold().strip() for name in avoid}
    groups = {}
    for kind, name, hint in re.findall(r'^\{kind:"([^"]+)",name:"([^"]+)",hint:"([^"]+)"',
                                       html.read_text(encoding="utf-8"), re.M):
        if name.casefold() not in excluded:
            groups.setdefault(kind, []).append({"name": name, "purpose": hint})
    return groups


def compose(mode, seed, subject=None, intensity=None, fullscreen=False,
            media=None, goal=None, feeling=None, avoid=()):
    rng = random.Random(seed)
    topics, sequence = MODES[mode]
    story = None
    if not subject:
        subject = rng.choice(topics)
        if mode == "landing":
            story = next(row for row in STORIES if row[0] == subject)
            sequence = story[2]
    elif mode == "landing":
        sequence = rng.choice(PATHS)
    goal = goal or {"store": "choose", "dashboard": "manage", "learning": "understand"}.get(mode, "explore")
    level = intensity or (5 if fullscreen or story else {"dashboard": 2, "learning": 2, "editorial": 3}.get(mode, 4))
    quiet = level < 3 or goal == "manage"
    media = media or ("interface" if quiet and not fullscreen else "photo")
    if fullscreen and media != "photo":
        raise ValueError("--fullscreen requires photographic media")
    leading, constraint = MEDIA[media]
    decision, intent = GOALS[goal]
    layouts = TASK_LAYOUTS if quiet else LAYOUTS
    if fullscreen:
        layouts = ["full-screen photograph with a low inset title", "full-screen photograph with an offset masthead"]
    choices = rng.sample(layouts, 2)
    cuts = rng.sample(UTILITY_TYPE if quiet else DISPLAY, 2)
    groups = catalogue(avoid)
    for pool in groups.values():
        rng.shuffle(pool)
    directions = []
    for i in range(2):
        parts = {"decision": decision, "control": "action"}
        if quiet:
            parts["scope"] = "menu"
        else:
            parts["opening"] = leading
            if level >= 4:
                parts["exchange"] = "bridge"
                parts["collection"] = ("grid", "deck")[i] if decision not in ("grid", "deck") else ("story", "reveal")[i]
            if level == 5:
                parts.update(rest="idle", close=("word", "story")[i])
        studies = {}
        for role, kind in parts.items():
            pool = groups.get(kind)
            studies[role] = {"group": kind, **(pool.pop() if pool else {"purpose": "Design a new state change for this role."})}
        direction = {
            "subject": subject, "sequence": sequence, "goal": goal, "decision": intent,
            "layout": choices[i], "media": media, "constraint": constraint,
            "media_search": story[3] if story and media == "photo" else f"{subject} {media} in context, detail and outcome",
            "colour_search": f"{subject} {feeling or ''} " + ("sample from real media" if i == 0 else "contrasting editorial palette"),
            "type_search": cuts[i], "studies": studies,
            "phone": "Preserve focus and the chosen state. Use a shorter exchange and a tap alternative.",
            "transfer": "Hold data steady and animate only the changed value." if quiet else
                        "Trace outgoing layer, stable anchor and incoming layer at start, midpoint, release and reverse.",
        }
        if story:
            direction["visitor"] = story[1]
        directions.append(direction)
    return {"brief": "Compare these candidates against the real visitor goal, assets and mood. Replace incompatible choices. Research colours and fonts before deciding.",
            "mode": mode, "intensity": level, "seed": seed, "feeling": feeling, "directions": directions}


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--mode", choices=MODES, default="landing")
    cli.add_argument("--subject", help="Keep the requested subject for both proposals")
    cli.add_argument("--seed", type=int, help="Repeat a previous pair of proposals")
    cli.add_argument("--intensity", type=int, choices=range(1, 6))
    cli.add_argument("--fullscreen", action="store_true", help="Keep the entire first frame photographic")
    cli.add_argument("--goal", choices=GOALS)
    cli.add_argument("--media", choices=MEDIA)
    cli.add_argument("--feeling", help="Carry the requested atmosphere into colour research")
    cli.add_argument("--avoid", action="append", default=[], help="Exclude one previous study by name, repeat as needed")
    args = cli.parse_args()
    if args.fullscreen and args.media not in (None, "photo"):
        cli.error("--fullscreen requires --media photo")
    seed = args.seed if args.seed is not None else random.SystemRandom().getrandbits(48)
    print(json.dumps(compose(args.mode, seed, args.subject, args.intensity, args.fullscreen,
                             args.media, args.goal, args.feeling, args.avoid), indent=2))
