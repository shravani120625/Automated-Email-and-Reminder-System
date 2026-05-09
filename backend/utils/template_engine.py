from jinja2 import Template

def render_template(template_str, context):
    template = Template(template_str)
    return template.render(**context)