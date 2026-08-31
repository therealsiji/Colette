import bpy
import math
from pathlib import Path
from mathutils import Vector


def material(name, color, metallic=0.0, roughness=0.5):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = roughness
    return mat


def add_torus(major_radius, minor_radius, z, mat):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major_radius,
        minor_radius=minor_radius,
        major_segments=64,
        minor_segments=12,
        location=(0, 0, z),
    )
    bpy.context.object.data.materials.append(mat)


def add_gem(location, scale, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, location=location)
    gem = bpy.context.object
    gem.scale = scale
    gem.data.materials.append(mat)


output_dir = Path(__file__).resolve().parents[1] / 'src' / 'assets'

for item in bpy.data.objects:
    bpy.data.objects.remove(item, do_unlink=True)

gold = material('Polished Gold', (0.78, 0.49, 0.08), metallic=0.88, roughness=0.2)
gold_dark = material('Gold Shadow', (0.32, 0.12, 0.012), metallic=0.78, roughness=0.28)
sapphire = material('Sapphire', (0.015, 0.17, 0.72), metallic=0.3, roughness=0.14)

# A thick, continuous royal band.
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.72, depth=0.58, location=(0, 0, 0))
band = bpy.context.object
band.data.materials.append(gold)

# A darker inset gives the band depth without adding unnecessary geometry.
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.735, depth=0.22, location=(0, 0, 0.02))
inset = bpy.context.object
inset.scale = (1, 1, 1)
inset.data.materials.append(gold_dark)

add_torus(1.73, 0.12, -0.31, gold)
add_torus(1.73, 0.1, 0.31, gold)

# Five raised crown points, arranged around the band as real mesh geometry.
for index in range(5):
    angle = index * (math.tau / 5)
    radius = 1.48
    x = math.sin(angle) * radius
    y = math.cos(angle) * radius
    bpy.ops.mesh.primitive_cone_add(
        vertices=4,
        radius1=0.52,
        radius2=0.01,
        depth=1.78,
        location=(x, y, 1.02),
        rotation=(0, 0, -angle),
    )
    point = bpy.context.object
    point.data.materials.append(gold)

    # Sapphire cabochon on each outward-facing point.
    outward = Vector((x, y, 0)).normalized()
    gem_location = Vector((x, y, 0.78)) + outward * 0.34
    add_gem(gem_location, (0.19, 0.19, 0.24), sapphire)

# Center jewel on the visible front of the crown after the GLB Y-up export.
add_gem((0, -1.75, -0.03), (0.22, 0.1, 0.22), sapphire)

bpy.ops.object.select_all(action='SELECT')
bpy.ops.wm.save_as_mainfile(filepath=str(output_dir / 'king-crown.blend'))
bpy.ops.export_scene.gltf(
    filepath=str(output_dir / 'king-crown.glb'),
    export_format='GLB',
    export_materials='EXPORT',
    export_apply=True,
    export_yup=True,
)
